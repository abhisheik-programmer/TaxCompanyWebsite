import { Resend } from 'resend';

const resendApiKey = process.env.RESEND_API_KEY;

export const resend = resendApiKey ? new Resend(resendApiKey) : null;

if (!resend) {
  if (process.env.NODE_ENV === 'development') {
    console.warn("RESEND_API_KEY is not defined in environment variables. Email dispatch will be mocked.");
  }
}
