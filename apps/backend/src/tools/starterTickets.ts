import { createTool } from '@mastra/core/tools';
import { z } from 'zod';
import fs from 'fs';
import path from 'path';

export const ticketTool = createTool({
  id: 'get-starter-ticket',
  description: 'Retrieves the first coding task based on the user persona.',
  inputSchema: z.object({
    role: z.string(),
  }),
  execute: async (input) => {
    
    // Adjusted relative path to go four levels up from 'apps/backend/src/tools/' assuming root is 4 levels up
    const filePath = path.join(__dirname, '../../../../resources/tier2_logic/starter_tickets.md');
    
    let content = '';
    try {
      content = fs.readFileSync(filePath, 'utf-8');
    } catch (err) {
      console.warn('Could not read starter_tickets.md', err);
      return { ticket: 'No ticket found (file missing).' };
    }

    // Find the section starting with ## that contains the role
    const sectionRegex = new RegExp(`## .*${input.role}[\\s\\S]*?(?=##|$)`, 'i');
    const sectionMatch = content.match(sectionRegex);
    
    if (!sectionMatch) {
      return { ticket: "No tickets found for this role." };
    }

    // Return the first two tickets in that section (all text until next delimiter)
    return { ticket: sectionMatch[0].trim() };
  },
});
