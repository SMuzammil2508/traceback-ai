import { mastra } from './mastra.config';
import dotenv from 'dotenv';
dotenv.config();

async function main() {
  const agent = mastra.getAgent('onboardingAgent');
  const userId = '31f5faac-6e97-4012-8807-8b14faff874e';
  
  console.log('Testing OnboardingAgent...');
  try {
    const result = await agent.generate('hello', {
      instructions: `The user's ID is ${userId}. NEVER ask for it.`
    });
    console.log('AGENT RESPONSE:', result.text);
  } catch (e) {
    console.error('AGENT FAILED:', e);
  }
}

main();
