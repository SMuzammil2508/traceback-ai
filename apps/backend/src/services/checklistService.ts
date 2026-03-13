import fs from 'fs';
import path from 'path';

export function getMergedChecklist(personaId: string) {
  const filePath = path.join(__dirname, '../../../../resources/tier2_logic/onboarding_checklists.md');
  const content = fs.readFileSync(filePath, 'utf-8');

  // Logic to parse the markdown (Stage 14)
  const commonTasks = parseMarkdownSection(content, 'Common Checklist');
  
  // Try to determine the role section based on personaId
  let roleSection = '';
  if (personaId === 'P-01' || personaId?.includes('intern') || personaId?.includes('Intern')) roleSection = 'Backend Intern Checklist';
  else if (personaId === 'P-02' || personaId?.includes('Junior Backend')) roleSection = 'Junior Backend Checklist';
  else if (personaId === 'P-03' || personaId?.includes('Junior Frontend')) roleSection = 'Junior Frontend Checklist';
  else if (personaId === 'P-04' || personaId?.includes('Senior Backend')) roleSection = 'Senior Backend Checklist';
  else if (personaId === 'P-05' || personaId?.includes('Senior DevOps')) roleSection = 'Senior DevOps';
  else if (personaId === 'P-06' || personaId?.includes('Junior Full-Stack')) roleSection = 'Junior Full-Stack Checklist';
  else roleSection = personaId; // Fallback
  
  const roleTasks = parseMarkdownSection(content, roleSection); 

  return [...commonTasks, ...roleTasks];
}

function parseMarkdownSection(content: string, sectionTitle: string) {
  // Hackathon-speed regex to find tasks like [C-01] or [BI-05]
  const regex = new RegExp(`## ${sectionTitle}[\\s\\S]*?(?=##|$)`, 'i');
  const section = content.match(regex)?.[0] || '';
  
  const tasks = section.split('\n')
    .filter(line => line.trim().startsWith('|') && !line.includes('---|') && !line.includes('| # |'))
    .map(line => {
      const parts = line.split('|').map(p => p.trim());
      return {
        task_code: parts[1] || 'UNK',
        task_name: parts[2] || 'Untitled Task'
      };
    });

  return tasks;
}

// Part of Stage 15
export async function initializeUserOnboarding(supabase: any, profile: any) {
  // 1. Build the list
  const tasks = getMergedChecklist(profile.persona_id);

  // 2. Prepare for Supabase
  const checklistEntries = tasks.map(task => ({
    user_id: profile.user_id,
    task_code: task.task_code,
    task_name: task.task_name,
    is_completed: false
  }));

  // 3. Insert!
  const { error } = await supabase.from('checklists').insert(checklistEntries);
  if (error) throw error;
  
  return { success: true, taskCount: tasks.length };
}
