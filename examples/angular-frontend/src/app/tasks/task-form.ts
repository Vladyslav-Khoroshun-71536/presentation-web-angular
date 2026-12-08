import { Component, OnInit, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { TaskApiService } from '../core/task-api.service';
import { Category } from '../core/task.models';

@Component({
  selector: 'app-task-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './task-form.html',
})
export class TaskForm implements OnInit {
  private readonly api = inject(TaskApiService);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);

  readonly id = input<string>();

  protected readonly categories = signal<Category[]>([]);
  protected readonly saving = signal(false);
  protected readonly error = signal<string | null>(null);

  protected readonly form = this.fb.group({
    title: this.fb.nonNullable.control('', [Validators.required, Validators.maxLength(120)]),
    description: this.fb.nonNullable.control('', [Validators.maxLength(500)]),
    categoryId: this.fb.control<number | null>(null),
  });

  get isEdit(): boolean {
    return !!this.id();
  }

  ngOnInit(): void {
    this.api.getCategories().subscribe({
      next: (categories) => this.categories.set(categories),
      error: (err: Error) => this.error.set(err.message),
    });
    const id = this.id();
    if (id) {
      this.api.getTask(Number(id)).subscribe({
        next: (task) =>
          this.form.setValue({
            title: task.title,
            description: task.description ?? '',
            categoryId: task.category_id,
          }),
        error: (err: Error) => this.error.set(err.message),
      });
    }
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const value = this.form.getRawValue();
    const payload = {
      title: value.title.trim(),
      description: value.description.trim() || null,
      category_id: value.categoryId,
    };
    this.saving.set(true);
    this.error.set(null);
    const request = this.isEdit
      ? this.api.updateTask(Number(this.id()), payload)
      : this.api.createTask(payload);
    request.subscribe({
      next: () => this.router.navigate(['/tasks']),
      error: (err: Error) => {
        this.error.set(err.message);
        this.saving.set(false);
      },
    });
  }
}
