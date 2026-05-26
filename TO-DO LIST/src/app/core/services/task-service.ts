import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { Task } from '../models/task';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  tasks: Task[] = [];

  constructor(private http: HttpClient) {}

  async loadTasks(): Promise<void> {
    const stored = localStorage.getItem('tasks');
    if (stored) {
      const parsed = JSON.parse(stored) as Task[];
      this.tasks = parsed.map((task) => ({
        ...task,
        createdAt: new Date(task.createdAt),
        completedAt: task.completedAt ? new Date(task.completedAt) : null,
      }));
      return;
    }

    const data = await firstValueFrom(this.http.get<Task[]>('/assets/data/task.json'));
    this.tasks = (data ?? []).map((task, index) => ({
      ...task,
      id: task.id ?? index + 1,
      createdAt: new Date(task.createdAt),
      completedAt: task.completedAt ? new Date(task.completedAt) : null,
    }));
    this.saveTasks();
  }

  private saveTasks(): void {
    localStorage.setItem('tasks', JSON.stringify(this.tasks));
  }

  getTasks(): Task[] {
    return this.tasks;
  }

  addTask(title: string, description: string): void {
    const nextId = this.tasks.length > 0 ? Math.max(...this.tasks.map((task) => task.id)) + 1 : 1;
    const newTask: Task = {
      id: nextId,
      title,
      description,
      createdAt: new Date(),
      completedAt: null,
      completed: false,
    };

    this.tasks.push(newTask);
    this.saveTasks();
  }

  deleteTask(id: number): void {
    this.tasks = this.tasks.filter((task) => task.id !== id);
    this.saveTasks();
  }

  toggleTaskCompletion(id: number): void {
    const task = this.tasks.find((task) => task.id === id);
    if (task) {
      task.completed = !task.completed;
      task.completedAt = task.completed ? new Date() : null;
      this.saveTasks();
    }
  }

  getCompletedTasks(): Task[] {
    return this.tasks.filter((task) => task.completed);
  }

  getPendingTasks(): Task[] {
    return this.tasks.filter((task) => !task.completed);
  }
}
