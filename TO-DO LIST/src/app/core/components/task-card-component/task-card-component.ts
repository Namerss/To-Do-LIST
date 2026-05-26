import { Component, EventEmitter, Input, Output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Task } from '../../models/task';

@Component({
  standalone: true,
  selector: 'app-task-card-component',
  imports: [DatePipe],
  templateUrl: './task-card-component.html',
})
export class TaskCardComponent {
  @Input() task!: Task;
  @Output() deleted = new EventEmitter<number>();
  @Output() toggled = new EventEmitter<number>();

  toggleTaskCompletion(): void {
    if (!this.task) {
      return;
    }
    this.toggled.emit(this.task.id);
  }

  deleteTask(): void {
    if (!this.task) {
      return;
    }
    this.deleted.emit(this.task.id);
  }
}
