import { supabase } from '@/lib/supabase';

export type Task = {
  id: string;
  title: string;
  completed: boolean;
  created_at: string;
};

const taskFields = 'id, title, completed, created_at';

export async function fetchTasks(): Promise<Task[]> {
  const { data, error } = await supabase
    .from('tasks')
    .select(taskFields)
    .order('created_at', { ascending: true });

  if (error) {
    throw error;
  }

  return (data ?? []) as Task[];
}

export async function createTask(title: string): Promise<Task> {
  const { data, error } = await supabase
    .from('tasks')
    .insert({ title })
    .select(taskFields)
    .maybeSingle();

  if (error) {
    throw error;
  }

  if (!data) {
    throw new Error('Не вдалося створити завдання.');
  }

  return data as Task;
}

export async function updateTask(taskId: string, completed: boolean): Promise<Task> {
  const { data, error } = await supabase
    .from('tasks')
    .update({ completed })
    .eq('id', taskId)
    .select(taskFields)
    .maybeSingle();

  if (error) {
    throw error;
  }

  if (!data) {
    throw new Error('Не вдалося оновити завдання.');
  }

  return data as Task;
}

export async function deleteTask(taskId: string): Promise<void> {
  const { error } = await supabase.from('tasks').delete().eq('id', taskId);

  if (error) {
    throw error;
  }
}

export async function clearTasks(taskIds: string[]): Promise<void> {
  if (taskIds.length === 0) return;

  const { error } = await supabase.from('tasks').delete().in('id', taskIds);

  if (error) {
    throw error;
  }
}
