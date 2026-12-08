import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { TaskForm } from './task-form';
import { TaskApiService } from '../core/task-api.service';

describe('TaskForm', () => {
  const api = {
    getCategories: vi.fn(() => of([{ id: 1, name: 'University' }])),
    getTask: vi.fn(),
    createTask: vi.fn(() => of({})),
    updateTask: vi.fn(() => of({})),
  };

  beforeEach(async () => {
    vi.clearAllMocks();
    await TestBed.configureTestingModule({
      imports: [TaskForm],
      providers: [provideRouter([{ path: 'tasks', children: [] }]), { provide: TaskApiService, useValue: api }],
    }).compileComponents();
  });

  it('does not send the form when the title is empty', async () => {
    const fixture = TestBed.createComponent(TaskForm);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    element.querySelector<HTMLButtonElement>('button[type=submit]')!.click();
    await fixture.whenStable();
    expect(api.createTask).not.toHaveBeenCalled();
    expect(element.textContent).toContain('Title is required.');
  });

  it('creates a task with trimmed values', async () => {
    const fixture = TestBed.createComponent(TaskForm);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const input = element.querySelector<HTMLInputElement>('input[formControlName=title]')!;
    input.value = '  Learn Angular  ';
    input.dispatchEvent(new Event('input'));
    element.querySelector<HTMLButtonElement>('button[type=submit]')!.click();
    await fixture.whenStable();
    expect(api.createTask).toHaveBeenCalledWith({ title: 'Learn Angular', description: null, category_id: null });
  });
});
