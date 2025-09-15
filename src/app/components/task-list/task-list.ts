import { Component, signal, computed } from '@angular/core';
import { TaskService } from '../../services/task';
import { TaskItemComponent } from '../task-item/task-item';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [TaskItemComponent], // ✅ only what we need
  templateUrl: './task-list.html',
  styleUrls: ['./task-list.scss']
})
export class TaskListComponent {
  statusFilter = signal<'all' | 'pending' | 'completed'>('all');
  categoryFilter = signal<'All' | 'Work' | 'Personal' | 'Urgent'>('All');

  tasks = computed(() => this.taskService.tasks());
  filtered = computed(() => {
    let items = this.tasks();

    const status = this.statusFilter();
    if (status === 'pending') items = items.filter(t => !t.completed);
    if (status === 'completed') items = items.filter(t => t.completed);

    const cat = this.categoryFilter();
    if (cat !== 'All') items = items.filter(t => t.category === cat);

    return items;
  });

  categories: Array<'All' | 'Work' | 'Personal' | 'Urgent'> = ['All', 'Work', 'Personal', 'Urgent'];

  constructor(private taskService: TaskService) {}

  setStatusFilter(v: 'all' | 'pending' | 'completed') {
    this.statusFilter.set(v);
  }

  setCategoryFilter(v: 'All' | 'Work' | 'Personal' | 'Urgent') {
    this.categoryFilter.set(v);
  }
}
