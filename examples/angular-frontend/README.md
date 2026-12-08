# Task Manager – Angular client (topic B06)

Angular 22 client for the Task Manager REST API (`/api/v1/tasks`, `/api/v1/categories`).
It uses standalone components, signals, a service with dependency injection, lazy-loaded routes,
reactive forms and `HttpClient`.

## Prerequisites

- Node.js 22 (LTS) and npm 10+
- Access to the Task Manager API: the deployed instance `https://jajakoob.coffeedev.dev`
  or a local backend from `../task-manager-backend`

## Run

```bash
npm ci
npm start            # ng serve with proxy.conf.json → http://localhost:4200
```

`proxy.conf.json` forwards every `/api` request from `localhost:4200` to the deployed API,
so the browser sees one origin and no CORS configuration is needed.
To use a local backend, change `target` to `http://localhost:8080` and `secure` to `false`.

## Test and build

```bash
npm test -- --watch=false   # Vitest, 11 tests in 4 files
npm run build               # output: dist/angular-frontend/browser/
```

## Structure

| Path | Content |
|---|---|
| `src/app/app.config.ts` | Providers: router (with component input binding), HttpClient |
| `src/app/app.routes.ts` | Routes `/tasks`, `/tasks/new`, `/tasks/:id/edit`, `/categories`, `/statistics` (lazy) |
| `src/app/core/` | `task.models.ts`, `TaskApiService`, `API_BASE_URL` token |
| `src/app/tasks/` | `TaskList` (container), `TaskItem` (input/output), `TaskForm` (reactive form) |
| `src/app/categories/` | `CategoryPage` |
| `src/app/statistics/` | `StatisticsPage` (computed signal) and `calculateStatistics()` |

## Manual test scenario

1. Open `/tasks`: the list is loaded from the API.
2. Filter by category and by status (Incomplete / Completed).
3. Toggle a task, change its category in the list.
4. New task with an empty title → "Title is required." and no request in the Network tab.
5. Create a task with a category → back on the list.
6. Edit a task via `/tasks/<id>/edit` → PATCH request.
7. Delete a task → DELETE request, 204.
8. Add a category on `/categories` (a duplicate name returns 409).
9. `/statistics` → Refresh Statistics.
10. Reload the page: the data is still there (PostgreSQL).
