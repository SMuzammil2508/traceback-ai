import { Agent } from '@mastra/core/agent';
import { google } from '@ai-sdk/google';
import fs from 'fs';
import path from 'path';

export const profilerAgent = new Agent({
  id: 'profiler-agent',
  name: 'ProfilerAgent',
  instructions: `
    You are an expert HR Coordinator. 
    Your task is to take a user's self-introduction and match them to exactly ONE persona 
    from the 'employee_personas.md' file.
    
    Output ONLY a JSON object:
    {
      "persona_id": "e.g., P-01",
      "role": "Backend/Frontend/DevOps",
      "experience_level": "Intern/Junior/Senior",
      "focus": "The Expected Onboarding Focus string from the file"
    }
  `,
  model: google('gemini-2.5-flash'),
});


// Helper function for the "Skill-like" read
export function getPersonaData() {
  const filePath = path.join(__dirname, '../../../../resources/tier2_logic/employee_personas.md');
  return fs.readFileSync(filePath, 'utf-8');
}
