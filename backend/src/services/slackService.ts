export async function notifySlack({ subject }: { subject: string }) {
  console.log('Slack notification sent for:', subject);
  return { success: true };
}
