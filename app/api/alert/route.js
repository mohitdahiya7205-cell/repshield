import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request) {
  const body = await request.json();
  const rating = body.rating;
  const category = body.category;
  const comment = body.comment;
  const businessName = body.businessName;

  const subject = 'RepShield Alert - ' + rating + ' star complaint';
  const message = businessName + ' just received a ' + rating + ' star rating.\n\nCategory: ' + category + '\nComment: ' + comment;

  const result = await resend.emails.send({
    from: 'onboarding@resend.dev',
    to: 'mohitdahiya7205@gmail.com',
    subject: subject,
    text: message,
  });

  console.log('RESEND RESULT:', JSON.stringify(result));

  return Response.json(result);
}