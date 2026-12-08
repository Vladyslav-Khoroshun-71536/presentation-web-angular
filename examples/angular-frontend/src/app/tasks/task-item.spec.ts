import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { TaskItem } from './task-item';
import { Task } from '../core/task.models';

const task: Task = {
  id: 7,
  title: '<b>Learn Angular</b>',
  description: null,
  completed: false,
  category_id: null,
  category_name: null,
  created_at: '2026-12-06T10:00:00Z',
};

describe('TaskItem', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [TaskItem], providers: [provideRouter([])] }).compileComponents();
  });

  it('shows the title as text and emits toggled on click', async () => {
    const fixture = TestBed.createComponent(TaskItem);
    fixture.componentRef.setInput('task', task);
    let emitted: Task | undefined;
    fixture.componentInstance.toggled.subscribe((t) => (emitted = t));
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('h3')!.textContent).toBe('<b>Learn Angular</b>');
    expect(element.querySelector('b')).toBeNull();
    element.querySelector<HTMLButtonElement>('.task-actions button')!.click();
    expect(emitted?.id).toBe(7);
  });
});
