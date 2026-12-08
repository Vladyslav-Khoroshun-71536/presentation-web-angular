import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { forkJoin } from 'rxjs';
import { TaskApiService } from '../core/task-api.service';
import { Category, Task } from '../core/task.models';
import { calculateStatistics } from './statistics';

@Component({
  selector: 'app-statistics-page',
  templateUrl: './statistics-page.html',
})
export class StatisticsPage implements OnInit {
  private readonly api = inject(TaskApiService);

  private readonly tasks = signal<Task[]>([]);
  private readonly categories = signal<Category[]>([]);
  protected readonly error = signal<string | null>(null);
  protected readonly stats = computed(() => calculateStatistics(this.tasks(), this.categories()));

  ngOnInit(): void {
    this.refresh();
  }

  refresh(): void {
    forkJoin({ tasks: this.api.getTasks(), categories: this.api.getCategories() }).subscribe({
      next: ({ tasks, categories }) => {
        this.tasks.set(tasks);
        this.categories.set(categories);
        this.error.set(null);
      },
      error: (err: Error) => this.error.set(err.message),
    });
  }
}
