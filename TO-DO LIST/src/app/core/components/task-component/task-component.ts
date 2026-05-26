import { Component, OnInit } from '@angular/core';
import { TaskCardComponent } from '../task-card-component/task-card-component';
import { TaskFormComponent } from '../task-form-component/task-form-component';
import { Task } from '../../models/task';
import { TaskService } from '../../services/task-service';

@Component({
  standalone: true,
  selector: 'app-task-component',
  imports: [TaskCardComponent, TaskFormComponent],
  templateUrl: './task-component.html',
})
export class TaskComponent implements OnInit {
  tasks: Task[] = [];
  filter: 'all' | 'pending' | 'completed' = 'all';
  showForm = false;

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.taskService.loadTasks().then(() => {
      this.refreshTasks();
    });
  }

  refreshTasks(): void {
    if (this.filter === 'completed') {
      this.tasks = this.taskService.getCompletedTasks();
    } else if (this.filter === 'pending') {
      this.tasks = this.taskService.getPendingTasks();
    } else {
      this.tasks = this.taskService.getTasks();
    }
  }

  openForm(): void {
    this.showForm = true;
  }

  closeForm(): void {
    this.showForm = false;
  }

  onSaved(): void {
    this.closeForm();
    this.refreshTasks();
  }

  applyFilter(filter: 'all' | 'pending' | 'completed'): void {
    this.filter = filter;
    this.refreshTasks();
  }

  onDelete(id: number): void {
    this.taskService.deleteTask(id);
    this.refreshTasks();
  }

  onToggle(id: number): void {
    this.taskService.toggleTaskCompletion(id);
    this.refreshTasks();
  }
}
