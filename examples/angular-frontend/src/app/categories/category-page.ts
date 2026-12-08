import { Component, OnInit, inject, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { TaskApiService } from '../core/task-api.service';
import { Category } from '../core/task.models';

@Component({
  selector: 'app-category-page',
  imports: [ReactiveFormsModule],
  templateUrl: './category-page.html',
})
export class CategoryPage implements OnInit {
  private readonly api = inject(TaskApiService);

  protected readonly categories = signal<Category[]>([]);
  protected readonly error = signal<string | null>(null);
  protected readonly name = new FormControl('', { nonNullable: true, validators: [Validators.required] });

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.api.getCategories().subscribe({
      next: (categories) => this.categories.set(categories),
      error: (err: Error) => this.error.set(err.message),
    });
  }

  add(): void {
    const name = this.name.value.trim();
    if (!name) {
      this.name.markAsTouched();
      return;
    }
    this.api.createCategory(name).subscribe({
      next: () => {
        this.name.reset();
        this.error.set(null);
        this.load();
      },
      error: (err: Error) => this.error.set(err.message),
    });
  }
}
