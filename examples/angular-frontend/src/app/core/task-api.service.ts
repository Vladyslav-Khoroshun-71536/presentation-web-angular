import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, map, throwError } from 'rxjs';
import { API_BASE_URL } from './api-config';
import { Category, Task, TaskCreateRequest, TaskFilter, TaskUpdateRequest } from './task.models';

@Injectable({ providedIn: 'root' })
export class TaskApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = inject(API_BASE_URL);

  getTasks(filter: TaskFilter = {}): Observable<Task[]> {
    let params = new HttpParams();
    if (filter.categoryId != null) {
      params = params.set('category_id', filter.categoryId);
    }
    if (filter.completed != null) {
      params = params.set('completed', filter.completed);
    }
    return this.http
      .get<Task[]>(`${this.baseUrl}/tasks`, { params })
      .pipe(catchError((error) => this.fail(error)));
  }

  getTask(id: number): Observable<Task> {
    return this.getTasks().pipe(
      map((tasks) => {
        const task = tasks.find((t) => t.id === id);
        if (!task) {
          throw new Error(`Task ${id} not found`);
        }
        return task;
      }),
    );
  }

  createTask(request: TaskCreateRequest): Observable<Task> {
    return this.http
      .post<Task>(`${this.baseUrl}/tasks`, request)
      .pipe(catchError((error) => this.fail(error)));
  }

  updateTask(id: number, changes: TaskUpdateRequest): Observable<Task> {
    const params = new HttpParams().set('id', id);
    return this.http
      .patch<Task>(`${this.baseUrl}/tasks`, changes, { params })
      .pipe(catchError((error) => this.fail(error)));
  }

  deleteTask(id: number): Observable<void> {
    const params = new HttpParams().set('id', id);
    return this.http
      .delete<void>(`${this.baseUrl}/tasks`, { params })
      .pipe(catchError((error) => this.fail(error)));
  }

  getCategories(): Observable<Category[]> {
    return this.http
      .get<Category[]>(`${this.baseUrl}/categories`)
      .pipe(catchError((error) => this.fail(error)));
  }

  createCategory(name: string): Observable<Category> {
    return this.http
      .post<Category>(`${this.baseUrl}/categories`, { name })
      .pipe(catchError((error) => this.fail(error)));
  }

  private fail(error: HttpErrorResponse): Observable<never> {
    return throwError(() => new Error(toUserMessage(error)));
  }
}

export function toUserMessage(error: HttpErrorResponse): string {
  if (error.status === 0) {
    return 'Cannot reach the server. Check your connection or try again later.';
  }
  const serverMessage = typeof error.error === 'object' && error.error ? error.error.message : null;
  return `HTTP ${error.status}: ${serverMessage || error.statusText || 'Request failed'}`;
}
