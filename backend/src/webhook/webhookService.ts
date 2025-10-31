import axios from 'axios';

export async function triggerWebhook(email: any) {
  await axios.post('https://webhook.site/YOUR-TEST-URL', { email });
}
