import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../../services/task-service';

@Component({
  standalone: true,
  selector: 'app-task-form-component',
  imports: [FormsModule],
  templateUrl: './task-form-component.html',
})
export class TaskFormComponent {
  title = '';
  description = '';

  @Output() saved = new EventEmitter<void>();
  @Output() cancel = new EventEmitter<void>();

  constructor(private taskService: TaskService) {}

  addTask(): void {
    if (!this.title.trim()) return;

    this.taskService.addTask(this.title.trim(), this.description.trim());
    this.title = '';
    this.description = '';
    this.saved.emit();
  }

  closeForm(): void {
    this.cancel.emit();
  }
}
