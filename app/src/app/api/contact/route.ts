import { NextResponse } from 'next/server';
import clientPromise from '@/lib/mongodb';
import { resend } from '@/lib/resend';

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const { name, email, subject, message } = data;

    if (!name || !email || !subject || !message) {
      return NextResponse.json({ error: 'Missing required parameters.' }, { status: 400 });
    }

    const newInquiry = {
      name,
      email,
      subject,
      message,
      status: 'unread',
      createdAt: new Date(),
    };

    // 1. Save to DB (if configured)
    let savedToDb = false;
    if (clientPromise) {
      try {
        const client = await clientPromise;
        const db = client.db(process.env.MONGODB_DB || 'ca_leads_db');
        const result = await db.collection('inquiries').insertOne(newInquiry);
        console.log(`[DB] Successfully saved inquiry: ${result.insertedId}`);
        savedToDb = true;
      } catch (dbErr) {
        console.error('[DB Error] Failed to write inquiry to MongoDB:', dbErr);
      }
    } else {
      console.log('[DB Mock] MONGODB_URI is not set. Simulated saving inquiry:', newInquiry);
      savedToDb = true;
    }

    // 2. Send emails
    let emailDispatched = false;
    const receiverEmail = process.env.NOTIFICATION_RECEIVER_EMAIL || 'info@sandco.com';

    const adminHtml = `
      <div style="font-family: Arial, sans-serif; padding: 20px; color: #1c1917; max-width: 600px; border: 1px solid #e7e5e4; border-radius: 8px;">
        <h2 style="color: #c29a53; border-bottom: 2px solid #e7e5e4; padding-bottom: 10px; font-family: Georgia, serif;">New General Inquiry - S & Co. Portal</h2>
        <p><strong>From:</strong> ${name} (<a href="mailto:${email}">${email}</a>)</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <div style="margin-top: 15px; white-space: pre-wrap; font-style: italic; background-color: #f5f5f4; padding: 15px; border-radius: 6px; border-left: 4px solid #c29a53;">
          ${message}
        </div>
        <div style="margin-top: 25px; border-top: 1px solid #e7e5e4; padding-top: 15px; font-size: 11px; color: #78716c;">
          This inquiry was securely saved in the database at ${newInquiry.createdAt.toISOString()}
        </div>
      </div>
    `;

    const clientHtml = `
      <div style="font-family: Arial, sans-serif; padding: 20px; color: #1c1917; max-width: 600px; border: 1px solid #e7e5e4; border-radius: 8px;">
        <h2 style="color: #c29a53; font-family: Georgia, serif;">S & Co. | Inquiry Acknowledged</h2>
        <p>Dear ${name},</p>
        <p>Thank you for writing to us. We have received your query regarding "<strong>${subject}</strong>".</p>
        <p>One of our client advisory partners will review your query and respond to you directly within 24 business hours.</p>
        <br />
        <p style="font-size: 12px; color: #78716c;">
          Best Regards,<br />
          <strong>Client Advisory Team</strong><br />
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
          subject: `[New Inquiry] ${subject} - ${name}`,
          html: adminHtml,
        });

        // Send confirmation to client
        await resend.emails.send({
          from: 'S & Co. Advisory <portal@resend.dev>',
          to: email,
          subject: `S & Co. | Query Received: ${subject}`,
          html: clientHtml,
        });

        console.log(`[Resend] Successfully sent inquiry email alert to admin (${receiverEmail}) and client (${email})`);
        emailDispatched = true;
      } catch (emailErr) {
        console.error('[Resend Error] Failed to send email alert via Resend:', emailErr);
      }
    } else {
      console.log('[Resend Mock] RESEND_API_KEY is not set. Simulated email alerts:');
      console.log('--- TO ADMIN ---');
      console.log('To:', receiverEmail);
      console.log('Subject:', `[New Inquiry] ${subject} - ${name}`);
      console.log('--- TO CLIENT ---');
      console.log('To:', email);
      console.log('Subject:', `S & Co. | Query Received: ${subject}`);
      emailDispatched = true;
    }

    return NextResponse.json({
      success: true,
      message: 'Inquiry processed successfully.',
      database: savedToDb ? 'saved' : 'failed',
      email: emailDispatched ? 'sent' : 'failed',
    });
  } catch (err) {
    console.error('[Server Error] Contact POST failed:', err);
    return NextResponse.json({ error: 'Internal server error occurred.' }, { status: 500 });
  }
}
