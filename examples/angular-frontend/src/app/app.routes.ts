import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'tasks' },
  { path: 'tasks', loadComponent: () => import('./tasks/task-list').then((m) => m.TaskList) },
  { path: 'tasks/new', loadComponent: () => import('./tasks/task-form').then((m) => m.TaskForm) },
  { path: 'tasks/:id/edit', loadComponent: () => import('./tasks/task-form').then((m) => m.TaskForm) },
  { path: 'categories', loadComponent: () => import('./categories/category-page').then((m) => m.CategoryPage) },
  { path: 'statistics', loadComponent: () => import('./statistics/statistics-page').then((m) => m.StatisticsPage) },
  { path: '**', redirectTo: 'tasks' },
];
