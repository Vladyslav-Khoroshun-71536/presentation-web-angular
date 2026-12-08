import { Component, input, output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Category, Task } from '../core/task.models';

@Component({
  selector: 'app-task-item',
  imports: [RouterLink, DatePipe],
  templateUrl: './task-item.html',
  host: { class: 'card task', '[class.done]': 'task().completed' },
})
export class TaskItem {
  readonly task = input.required<Task>();
  readonly categories = input<Category[]>([]);

  readonly toggled = output<Task>();
  readonly deleted = output<Task>();
  readonly categoryChanged = output<{ task: Task; categoryId: number | null }>();

  onCategoryChange(value: string): void {
    this.categoryChanged.emit({ task: this.task(), categoryId: value === '' ? null : Number(value) });
  }
}
