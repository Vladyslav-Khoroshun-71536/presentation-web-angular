import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TaskApiService } from './task-api.service';

describe('TaskApiService', () => {
  let service: TaskApiService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(TaskApiService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('sends filters as query parameters', () => {
    service.getTasks({ categoryId: 1, completed: false }).subscribe();
    const req = http.expectOne((r) => r.url === '/api/v1/tasks');
    expect(req.request.method).toBe('GET');
    expect(req.request.params.get('category_id')).toBe('1');
    expect(req.request.params.get('completed')).toBe('false');
    req.flush([]);
  });

  it('omits empty filters', () => {
    service.getTasks({ categoryId: null, completed: null }).subscribe();
    const req = http.expectOne('/api/v1/tasks');
    expect(req.request.params.keys().length).toBe(0);
    req.flush([]);
  });

  it('updates a task with PATCH and id query parameter', () => {
    service.updateTask(5, { completed: true }).subscribe();
    const req = http.expectOne((r) => r.url === '/api/v1/tasks' && r.params.get('id') === '5');
    expect(req.request.method).toBe('PATCH');
    expect(req.request.body).toEqual({ completed: true });
    req.flush({});
  });

  it('creates a task with POST', () => {
    service.createTask({ title: 'Learn Angular', description: null, category_id: 2 }).subscribe();
    const req = http.expectOne('/api/v1/tasks');
    expect(req.request.method).toBe('POST');
    expect(req.request.body.title).toBe('Learn Angular');
    req.flush({ id: 10 }, { status: 201, statusText: 'Created' });
  });

  it('turns an HTTP error into a readable message', () => {
    let message = '';
    service.deleteTask(999).subscribe({ error: (err: Error) => (message = err.message) });
    const req = http.expectOne((r) => r.url === '/api/v1/tasks');
    expect(req.request.method).toBe('DELETE');
    req.flush({ message: 'Task not found' }, { status: 404, statusText: 'Not Found' });
    expect(message).toBe('HTTP 404: Task not found');
  });

  it('reports a network error', () => {
    let message = '';
    service.getCategories().subscribe({ error: (err: Error) => (message = err.message) });
    http.expectOne('/api/v1/categories').error(new ProgressEvent('error'));
    expect(message).toContain('Cannot reach the server');
  });
});
