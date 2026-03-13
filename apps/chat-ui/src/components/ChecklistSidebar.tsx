'use client';
import { useEffect, useState } from 'react';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder';
const supabase = createClient(supabaseUrl, supabaseKey);

export default function ChecklistSidebar({ userId }: { userId: string }) {
  const [tasks, setTasks] = useState<any[]>([]);

  useEffect(() => {
    // 1. Initial Load
    fetchTasks();

    // 2. Stage 24: Subscribe to Real-time updates
    const channel = supabase
      .channel('schema-db-changes')
      .on('postgres_changes', 
        { event: 'UPDATE', schema: 'public', table: 'checklists', filter: `user_id=eq.${userId}` },
        (payload) => {
          setTasks((current) => 
            current.map(t => t.task_code === payload.new.task_code ? payload.new : t)
          );
        }
      )
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, [userId]);

  const fetchTasks = async () => {
    const { data } = await supabase.from('checklists').select('*').eq('user_id', userId).order('task_code');
    setTasks(data || []);
  };

  return (
    <div className="w-80 border-l p-4 bg-gray-50 h-screen overflow-y-auto text-gray-800">
      <h2 className="font-bold text-xl mb-4 text-black">Onboarding Progress</h2>
      {tasks.length === 0 ? <p className="text-gray-500 text-sm">No tasks assigned yet.</p> : null}
      {tasks.map(task => (
        <div key={task.task_code} className="flex items-center gap-2 mb-2 p-2 bg-white rounded shadow-sm">
          <input type="checkbox" checked={task.is_completed} readOnly className="rounded border-gray-300 w-4 h-4 text-blue-600" />
          <span className={task.is_completed ? "line-through text-gray-400 font-medium" : "text-sm font-medium text-gray-700"}>
            {task.task_code}: {task.task_name || task.task_code}
          </span>
        </div>
      ))}
    </div>
  );
}
