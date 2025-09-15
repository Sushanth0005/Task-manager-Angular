export interface Task {
  id: number;
  title: string;
  category: 'Work' | 'Personal' | 'Urgent';
  completed: boolean;
  dueDate?: string;
}
