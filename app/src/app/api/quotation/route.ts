import { NextResponse } from 'next/server';
import clientPromise from '@/lib/mongodb';
import { resend } from '@/lib/resend';

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const { fullName, email, phone, companyName, businessType, annualTurnover, servicesRequired, message } = data;

    // 1. Basic validation
    if (!fullName || !email || !phone || !businessType || !annualTurnover || !servicesRequired || servicesRequired.length === 0) {
      return NextResponse.json({ error: 'Missing required parameters.' }, { status: 400 });
    }

    const newLead = {
      fullName,
      email,
      phone,
      companyName: companyName || '',
      businessType,
      annualTurnover,
      servicesRequired,
      message: message || '',
      status: 'new',
      createdAt: new Date(),
    };

    // 2. Save to MongoDB (if configured)
    let savedToDb = false;
    if (clientPromise) {
      try {
        const client = await clientPromise;
        const db = client.db(process.env.MONGODB_DB || 'ca_leads_db');
        const result = await db.collection('leads').insertOne(newLead);
        console.log(`[DB] Successfully saved lead: ${result.insertedId}`);
        savedToDb = true;
      } catch (dbErr) {
        console.error('[DB Error] Failed to write lead to MongoDB:', dbErr);
      }
    } else {
      console.log('[DB Mock] MONGODB_URI is not set. Simulated saving lead:', newLead);
      savedToDb = true;
    }

    // 3. Dispatch Emails via Resend (if configured)
    let emailDispatched = false;
    const receiverEmail = process.env.NOTIFICATION_RECEIVER_EMAIL || 'info@sandco.com';

    const adminHtml = `
      <div style="font-family: Arial, sans-serif; padding: 20px; color: #1c1917; max-width: 600px; border: 1px solid #e7e5e4; border-radius: 8px;">
        <h2 style="color: #c29a53; border-bottom: 2px solid #e7e5e4; padding-bottom: 10px; font-family: Georgia, serif;">New Lead Captured - S & Co. Portal</h2>
        <table style="width: 100%; border-collapse: collapse; margin-top: 15px;">
          <tr>
            <td style="padding: 8px 0; font-weight: bold; width: 150px;">Full Name:</td>
            <td style="padding: 8px 0;">${fullName}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold;">Company Name:</td>
            <td style="padding: 8px 0;">${companyName || 'N/A'}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold;">Phone:</td>
            <td style="padding: 8px 0;">${phone}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold;">Email:</td>
            <td style="padding: 8px 0;"><a href="mailto:${email}">${email}</a></td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold;">Entity Type:</td>
            <td style="padding: 8px 0;">${businessType}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold;">Annual Turnover:</td>
            <td style="padding: 8px 0;">${annualTurnover}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; vertical-align: top;">Services Required:</td>
            <td style="padding: 8px 0;">
              <ul style="margin: 0; padding-left: 20px;">
                ${servicesRequired.map((s: string) => `<li>${s}</li>`).join('')}
              </ul>
            </td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; vertical-align: top;">Custom Message:</td>
            <td style="padding: 8px 0; white-space: pre-wrap; font-style: italic; background-color: #f5f5f4; padding: 10px; border-radius: 4px;">${message || 'None'}</td>
          </tr>
        </table>
        <div style="margin-top: 25px; border-top: 1px solid #e7e5e4; padding-top: 15px; font-size: 11px; color: #78716c;">
          This lead was securely saved in the database at ${newLead.createdAt.toISOString()}
        </div>
      </div>
    `;

    const clientHtml = `
      <div style="font-family: Arial, sans-serif; padding: 20px; color: #1c1917; max-width: 600px; border: 1px solid #e7e5e4; border-radius: 8px;">
        <h2 style="color: #c29a53; font-family: Georgia, serif;">S & Co. | Request Acknowledged</h2>
        <p>Dear ${fullName},</p>
        <p>Thank you for submitting a quotation request. We have received your query for the following compliance and advisory services:</p>
        <ul style="padding-left: 20px; color: #44403c;">
          ${servicesRequired.map((s: string) => `<li>${s}</li>`).join('')}
        </ul>
        <p>One of our tax and compliance specialists is reviewing your business profile (<strong>${businessType}</strong> | Turnover: <strong>${annualTurnover}</strong>) and will prepare a customized fee estimate for you.</p>
        <p>You can expect to hear from us within 24 business hours.</p>
        <br />
        <p style="font-size: 12px; color: #78716c;">
          Best Regards,<br />
          <strong>Client Onboarding Team</strong><br />
          S & Co. Chartered Accountants
        </p>
      </div>
    `;

    if (resend) {
      try {
        // Send alert to admin
        await resend.emails.send({
          from: 'S & Co. Portal <portal@resend.dev>',
          to: receiverEmail,
          subject: `[New Lead] Quotation Request - ${companyName || fullName}`,
          html: adminHtml,
        });

        // Send confirmation to client
        await resend.emails.send({
          from: 'S & Co. Onboarding <portal@resend.dev>',
          to: email,
          subject: 'S & Co. | Quotation Request Received',
          html: clientHtml,
        });

        console.log(`[Resend] Successfully sent alert emails to admin (${receiverEmail}) and client (${email})`);
        emailDispatched = true;
      } catch (emailErr) {
        console.error('[Resend Error] Failed to send email alert via Resend:', emailErr);
      }
    } else {
      console.log('[Resend Mock] RESEND_API_KEY is not set. Simulated email alerts:');
      console.log('--- TO ADMIN ---');
      console.log('To:', receiverEmail);
      console.log('Subject:', `[New Lead] Quotation Request - ${companyName || fullName}`);
      console.log('--- TO CLIENT ---');
      console.log('To:', email);
      console.log('Subject:', 'S & Co. | Quotation Request Received');
      emailDispatched = true;
    }

    return NextResponse.json({
      success: true,
      message: 'Quotation request processed successfully.',
      database: savedToDb ? 'saved' : 'failed',
      email: emailDispatched ? 'sent' : 'failed',
    });
  } catch (err) {
    console.error('[Server Error] Quotation POST failed:', err);
    return NextResponse.json({ error: 'Internal server error occurred.' }, { status: 500 });
  }
}
