import { Injectable, signal } from '@angular/core';
import { Task } from '../models/task.model';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private tasksSignal = signal<Task[]>(this.loadTasks());
  tasks = this.tasksSignal.asReadonly();

  addTask(task: Task) {
    this.tasksSignal.update(tasks => {
      const updated = [...tasks, task];
      this.saveTasks(updated);
      return updated;
    });
  }

  toggleTask(id: number) {
    this.tasksSignal.update(tasks => {
      const updated = tasks.map(t =>
        t.id === id ? { ...t, completed: !t.completed } : t
      );
      this.saveTasks(updated);
      return updated;
    });
  }

  deleteTask(id: number) {
    this.tasksSignal.update(tasks => {
      const updated = tasks.filter(t => t.id !== id);
      this.saveTasks(updated);
      return updated;
    });
  }

  // ✅ Only use localStorage if running in the browser
  private saveTasks(tasks: Task[]) {
    if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
      localStorage.setItem('tasks', JSON.stringify(tasks));
    }
  }

  private loadTasks(): Task[] {
    if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
      const data = localStorage.getItem('tasks');
      return data ? JSON.parse(data) : [];
    }
    return []; // SSR fallback
  }
}
