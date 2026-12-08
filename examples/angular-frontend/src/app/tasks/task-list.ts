import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TaskItem } from './task-item';
import { TaskApiService } from '../core/task-api.service';
import { Category, Task } from '../core/task.models';

@Component({
  selector: 'app-task-list',
  imports: [RouterLink, TaskItem],
  templateUrl: './task-list.html',
})
export class TaskList implements OnInit {
  private readonly api = inject(TaskApiService);

  protected readonly tasks = signal<Task[]>([]);
  protected readonly categories = signal<Category[]>([]);
  protected readonly loading = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly categoryFilter = signal<number | null>(null);
  protected readonly statusFilter = signal<boolean | null>(null);

  ngOnInit(): void {
    this.api.getCategories().subscribe({
      next: (categories) => this.categories.set(categories),
      error: (err: Error) => this.error.set(err.message),
    });
    this.reload();
  }

  reload(): void {
    this.loading.set(true);
    this.error.set(null);
    this.api
      .getTasks({ categoryId: this.categoryFilter(), completed: this.statusFilter() })
      .subscribe({
        next: (tasks) => {
          this.tasks.set(tasks);
          this.loading.set(false);
        },
        error: (err: Error) => {
          this.error.set(err.message);
          this.loading.set(false);
        },
      });
  }

  onCategoryChange(value: string): void {
    this.categoryFilter.set(value === '' ? null : Number(value));
    this.reload();
  }

  onStatusChange(value: string): void {
    this.statusFilter.set(value === '' ? null : value === 'true');
    this.reload();
  }

  toggle(task: Task): void {
    this.api.updateTask(task.id, { completed: !task.completed }).subscribe({
      next: () => this.reload(),
      error: (err: Error) => this.error.set(err.message),
    });
  }

  changeCategory(task: Task, categoryId: number | null): void {
    this.api.updateTask(task.id, { category_id: categoryId }).subscribe({
      next: () => this.reload(),
      error: (err: Error) => this.error.set(err.message),
    });
  }

  remove(task: Task): void {
    if (!confirm(`Delete "${task.title}"?`)) {
      return;
    }
    this.api.deleteTask(task.id).subscribe({
      next: () => this.reload(),
      error: (err: Error) => this.error.set(err.message),
    });
  }
}
