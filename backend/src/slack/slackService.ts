import axios from 'axios';

export async function notifySlack(email: any) {
  await axios.post(process.env.SLACK_WEBHOOK_URL!, {
    text: `New Interested Email: ${email.subject}`,
  });
}
