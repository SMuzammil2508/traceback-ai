import { profilerAgent, getPersonaData } from './agents/profiler';
import { initializeUserOnboarding } from './services/checklistService';
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);

async function testRiyaOnboarding() {
  console.log("🧪 Testing Onboarding for Riya...");

  // 1. Simulate User Intro
  const userInput = "Hi, I'm Riya. I've joined as a Backend Intern working on Node.js.";
  const personaFile = getPersonaData();

  // 2. Call the Agent (Tier 2 Logic)
  const result = await profilerAgent.generate([
    {
      role: "user",
      content: `Introduction: "${userInput}" \n\n Reference Personas: ${personaFile}`
    }
  ]);

  // Strip any markdown json blocks
  const jsonString = result.text.replace(/```json/g, '').replace(/```/g, '').trim();
  const profile = JSON.parse(jsonString);
  console.log("✅ Agent matched Persona:", profile);

  // 3. Create a dummy profile in DB
  const { data: user, error: userError } = await supabase.from('profiles').insert({
    full_name: "Riya",
    role: profile.role,
    experience_level: profile.experience_level
  }).select().single();

  if (userError) {
    console.error("❌ Error creating profile:", userError);
    return;
  }

  // 4. Trigger Checklist Generation
  await initializeUserOnboarding(supabase, { ...profile, user_id: user.id });
  
  console.log("🚀 Success! Check your Supabase 'checklists' table. You should see C-01 to C-28 + BI-01 to BI-20.");
}

testRiyaOnboarding();
