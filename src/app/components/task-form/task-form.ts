import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../../services/task';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './task-form.html',
  styleUrls: ['./task-form.scss']
})
export class TaskFormComponent {
  title = '';
  category: 'Work' | 'Personal' | 'Urgent' = 'Work';
  dueDate = '';

  constructor(private taskService: TaskService) {}

  addTask() {
    if (!this.title.trim()) return;
    const newTask: Task = {
      id: Date.now(),
      title: this.title,
      category: this.category,
      completed: false,
      dueDate: this.dueDate || undefined
    };
    this.taskService.addTask(newTask);
    this.title = '';
    this.category = 'Work';
    this.dueDate = '';
  }
}
