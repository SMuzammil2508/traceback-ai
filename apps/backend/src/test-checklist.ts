import { checklistTool } from './tools/checklistTool';
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);

async function main() {
  let testUserId = '123e4567-e89b-12d3-a456-426614174000';

  console.log('1. Setting up Test User and Task C-01...');
  let { data: users } = await supabase.from('profiles').select('id').limit(1);
  if (users && users.length > 0) {
    testUserId = users[0].id;
    console.log('Found existing user:', testUserId);
  } else {
    console.log('No users found in profiles. Trying to create a test user via Admin Auth...');
    const { data: authData, error: authError } = await supabase.auth.admin.createUser({
      email: `test-${Date.now()}@example.com`,
      password: 'password123',
      email_confirm: true
    });
    if (authData?.user) {
      testUserId = authData.user.id;
      // Also upsert profile if needed
      await supabase.from('profiles').upsert({ id: testUserId, role: 'Backend' }, { onConflict: 'id' });
      console.log('Created new auth user:', testUserId);
    } else {
      console.error('Could not create auth user:', authError);
    }
  }

  // Let's ensure we have a clean state for this dummy user
  await supabase.from('checklists').delete().eq('user_id', testUserId);
  
  const { error: insertError } = await supabase.from('checklists').insert([
    { user_id: testUserId, task_code: 'C-01', task_name: 'Test Task 1', is_completed: false },
    { user_id: testUserId, task_code: 'C-02', task_name: 'Test Task 2', is_completed: false }
  ]);
  if (insertError) console.error('Insert error:', insertError);

  console.log('\n2. Verifying State Before Tool Call:');
  const { data: beforeData } = await supabase
    .from('checklists')
    .select('*')
    .eq('user_id', testUserId)
    .order('task_code');
  console.dir(beforeData, { depth: null });

  console.log('\n3. Execution Tool Call -> MARK_COMPLETE C-01');
  const resultComplete = await checklistTool.execute!({
    userId: testUserId,
    action: 'MARK_COMPLETE',
    taskCode: 'C-01'
  }, {} as any);
  console.log('Tool Output:', resultComplete);

  console.log('\n4. Verifying State After Tool Call:');
  const { data: afterData } = await supabase
    .from('checklists')
    .select('*')
    .eq('user_id', testUserId)
    .order('task_code');
  console.dir(afterData, { depth: null });

  console.log('\n5. Execution Tool Call -> GET_CURRENT_STEP');
  const resultNext = await checklistTool.execute!({
    userId: testUserId,
    action: 'GET_CURRENT_STEP'
  }, {} as any);
  console.log('Tool Output:', resultNext);
}

main().catch(console.error);
