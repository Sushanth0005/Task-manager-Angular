import { Component, Input } from '@angular/core';
import { NgClass, NgIf } from '@angular/common';  // ✅ Import NgIf
import { Task } from '../../models/task.model';
import { TaskService } from '../../services/task'; // ✅ Correct path

@Component({
  selector: 'app-task-item',
  standalone: true,
  imports: [NgClass],  // ✅ Add NgIf here
  templateUrl: './task-item.html',
  styleUrls: ['./task-item.scss']
})
export class TaskItemComponent {
  @Input() task!: Task;

  constructor(private taskService: TaskService) {}

  toggle() {
    this.taskService.toggleTask(this.task.id);
  }

  delete() {
    this.taskService.deleteTask(this.task.id);
  }
}
