export type Priority = 'Low' | 'Medium' | 'High';

export type TaskStatus = 'pending' | 'completed';

export type TaskFilter = 'all' | 'pending' | 'completed';

export type SortOption = 'dueDate' | 'priority' | 'createdAt';

export interface StudyTask {
  id: string;
  title: string;
  subject: string;
  dueDate: string; // YYYY-MM-DD
  priority: Priority;
  status: TaskStatus;
  createdAt: string; // ISO timestamp
}

export interface TaskFormData {
  title: string;
  subject: string;
  dueDate: string;
  priority: Priority;
}
