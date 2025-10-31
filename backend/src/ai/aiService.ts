import { OpenAI } from 'openai';
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function categorizeEmail(emailBody: string): Promise<string> {
  const prompt = `Categorize the following email into one of: Interested, Meeting Booked, Not Interested, Spam, Out of Office.\n\n${emailBody}`;
  const result = await openai.completions.create({
    model: 'gpt-3.5-turbo',
    prompt,
    max_tokens: 5,
  });
  return result.choices[0].text.trim();
}
