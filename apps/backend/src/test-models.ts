import { google } from '@ai-sdk/google';
import { generateText } from 'ai';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.join(__dirname, '../.env') });

async function main() {
  const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY;
  console.log('Testing key:', apiKey?.slice(0, 10) + '...');
  
  try {
    const { text } = await generateText({
      model: google('gemini-1.5-flash'),
      prompt: 'Hello',
    });
    console.log('gemini-1.5-flash SUCCESS:', text);
  } catch (e: any) {
    console.log('gemini-1.5-flash FAILED:', e.message);
  }

  try {
    const { text } = await generateText({
      model: google('gemini-2.0-flash-exp'),
      prompt: 'Hello',
    });
    console.log('gemini-2.0-flash-exp SUCCESS:', text);
  } catch (e: any) {
    console.log('gemini-2.0-flash-exp FAILED:', e.message);
  }
}

main();
