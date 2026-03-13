import { createTool } from '@mastra/core/tools';
import { z } from 'zod';
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);

export const checklistTool = createTool({
  id: 'manage-checklist',
  description: 'Updates task status and retrieves the next pending task for the user.',
  inputSchema: z.object({
    userId: z.string(),
    action: z.enum(['MARK_COMPLETE', 'GET_CURRENT_STEP']),
    taskCode: z.string().optional(), // e.g., 'C-01'
  }),
  execute: async (input) => {
    if (input.action === 'MARK_COMPLETE' && input.taskCode) {
      const { error } = await supabase
        .from('checklists')
        .update({ is_completed: true, updated_at: new Date().toISOString() })
        .eq('user_id', input.userId)
        .eq('task_code', input.taskCode);

      if (error) throw error;
      return { message: `Task ${input.taskCode} marked as complete.` };
    }

    // GET_CURRENT_STEP: Find the first uncompleted task
    const { data, error } = await supabase
      .from('checklists')
      .select('*')
      .eq('user_id', input.userId)
      .eq('is_completed', false)
      .order('task_code', { ascending: true })
      .limit(1);

    if (error) throw error;
    return { nextTask: data[0] || 'ALL_COMPLETED' };
  },
});
