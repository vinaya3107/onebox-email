export async function triggerWebhook(email: string) {
  console.log('Webhook triggered for:', email);
  return { success: true };
}
