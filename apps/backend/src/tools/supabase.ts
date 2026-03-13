import { createTool } from '@mastra/core/tools';
import { z } from 'zod';
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);

// Assuming you need this function here as well since it was used in the execute block
async function generateEmbedding(text: string) {
    // Replace this with a real call to Voyage AI or Gemini Embeddings
    return new Array(1536).fill(0); // Mock vector for now
}

export const vectorSearchTool = createTool({
  id: 'vector-search',
  description: 'Searches the company knowledge base for technical info, policies, and FAQs.',
  inputSchema: z.object({
    query: z.string(),
  }),
  execute: async ({ input }) => {
    // 1. Generate embedding for the user's question
    const queryEmbedding = await generateEmbedding(input.query);

    // 2. Call Supabase RPC for vector similarity (Match Threshold: 0.5)
    const { data, error } = await supabase.rpc('match_documentation', {
      query_embedding: queryEmbedding,
      match_threshold: 0.5,
      match_count: 3,
    });

    if (error) throw error;
    return { results: data };
  },
});
