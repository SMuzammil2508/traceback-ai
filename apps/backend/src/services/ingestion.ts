import fs from 'fs';
import path from 'path';
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

// List of Tier 1 files as per Syrus guidelines
const TIER1_FILES = [
  'company_overview.md',
  'engineering_standards.md',
  'architecture_documentation.md',
  'setup_guides.md',
  'policies.md',
  'org_structure.md',
  'onboarding_faq.md'
];

export async function ingestTier1Data() {
  console.log('🚀 Starting Tier 1 Ingestion...');

  for (const fileName of TIER1_FILES) {
    const filePath = path.join(__dirname, '../../../../resources/tier1_rag', fileName);
    
    if (!fs.existsSync(filePath)) {
      console.warn(`⚠️ File not found: ${fileName}. Skipping.`);
      continue;
    }

    const content = fs.readFileSync(filePath, 'utf-8');

    // Stage 7: Simple Paragraph-based Chunking
    const chunks = content.split('\n\n').filter(c => c.trim().length > 0);

    for (const chunk of chunks) {
      // Stage 8: Generating Embeddings (Example using a placeholder for Voyage/Gemini)
      // In a real hackathon, you'd call your embedding API here
      const embedding = await generateEmbedding(chunk); 

      // Stage 9: Push to Supabase
      const { error } = await supabase.from('documentation').insert({
        content: chunk,
        metadata: { source: fileName, tier: 1 },
        embedding: embedding
      });

      if (error) console.error(`❌ Error inserting chunk from ${fileName}:`, error);
    }
    console.log(`✅ Ingested: ${fileName}`);
  }
}

// Placeholder for embedding logic (Stage 8)
async function generateEmbedding(text: string) {
    // Replace this with a real call to Voyage AI or Gemini Embeddings
    // return voyage.embed(text);
    return new Array(1536).fill(0); // Mock vector for now
}
