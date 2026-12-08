# From the Browser to Angular

**Team Project – IT · Technical Presentation · Advanced track (120 min)**
**Topics:** B01 – How Web Applications Work: HTML, CSS, JavaScript · B06 – Angular Fundamentals

Both topics are shown on one application: the Task Manager (Spring Boot REST API + PostgreSQL)
with two frontends, a plain HTML/CSS/JavaScript client (B01) and an Angular client (B06)
that use the same REST API.

## Authors and contributions

| Student ID                      | GitHub | Contribution |
|---------------------------------|---|---|
| **71536** (Vladyslav Khoroshun) | [Vladyslav-Khoroshun-71536](https://github.com/Vladyslav-Khoroshun-71536) | Presentation structure and slides, speaker notes, Angular client (`examples/angular-frontend`) with tests, README and documentation |
| **73705** (Mykhailo Liebiediev) | [Wonkiest29](https://github.com/Wonkiest29) | Task Manager backend and plain JavaScript frontend (`examples/task-manager-backend`), PostgreSQL schema, Docker deployment on the public server |

## Links

- GitHub repository: https://github.com/Vladyslav-Khoroshun-71536/presentation-web-angular
- YouTube recording: https://youtu.be/--iGmUni_T0 (2:01:44)
- PowerPoint: [presentation.pptx](presentation.pptx) (editable, full speaker notes)
- PDF (optional viewing copy): [presentation.pdf](presentation.pdf)
- Speaker notes as text: [doc/speaker-notes.md](doc/speaker-notes.md)
- Hosted demo (backend + plain JS frontend): https://jajakoob.coffeedev.dev/

## Learning objectives

After the presentation the viewer can:

1. Explain the full request flow: click → event → HTTP request → REST controller → PostgreSQL → JSON → DOM update.
2. Read and write front-end code: HTML structure and forms, CSS layout (box model, flexbox, grid), JavaScript with the DOM, events, `fetch` and `async/await`.
3. Build an Angular client: components, templates and control flow, signals, services and dependency injection, routing, reactive forms, `HttpClient`.
4. Verify and troubleshoot: unit tests, DevTools Network tab, CORS, 4xx/5xx errors.

## Contents (60 slides)

| Part | Slides | Topics |
|---|---|---|
| Introduction | 1–5 | Title, agenda, objectives, architecture, **Demo 1** (the deployed application) |
| Part 1 – Web fundamentals (B01) | 6–26 | URL → page, client/server, HTTP request/response, methods and status codes, JSON and REST, HTML, forms, CSS, flexbox/grid, accessibility, JavaScript, state, DOM, rendering, events and delegation, `fetch` and `async/await`, forms with JS, end-to-end flow, **Demo 2** (DevTools), takeaways |
| Part 2 – The application | 27–32 | Spring Boot layers, REST controller, PostgreSQL schema (1:N, foreign key), CORS, Docker deployment |
| Part 3 – Angular (B06) | 33–47 | Why a framework, CLI and structure, components, templates and control flow, input/output, signals, services and DI, application startup, HttpClient and Observables, error handling, routing and lazy loading, reactive forms, configuration and dev proxy, **Demo 3** (Angular client) |
| Part 4 – Quality and wrap-up | 48–60 | Tests (HttpTestingController, component tests), results, **Demo 4** (tests and build), deployment, vanilla JS vs Angular, troubleshooting, security checklist, limitations, summary, references |

Timestamps of the recording (https://youtu.be/--iGmUni_T0):

```
00:00 01. From the Browser to Angular
02:20 02. Agenda
04:17 03. Learning objectives
06:15 04. One application, two frontends
08:18 05. Demo 1 · The application we will build on
10:26 06. Part 1
11:29 07. What happens when you open a URL
13:36 08. Client and server: who does what
15:39 09. Anatomy of an HTTP request and response
17:52 10. HTTP methods and status codes in our API
20:02 11. JSON and REST in one slide
22:00 12. HTML: the structure of the page
23:54 13. HTML forms and accessibility
25:57 14. CSS: selectors, cascade and the box model
28:05 15. Layout with Flexbox, Grid and media queries
30:00 16. Accessibility and responsive design
32:09 17. JavaScript essentials for the frontend
34:21 18. Where does the data live?
36:28 19. The DOM: the page as a tree of objects
38:35 20. Rendering a list from data
40:46 21. Events and event delegation
42:46 22. fetch, Promises and async/await
45:13 23. Submitting a form with JavaScript
47:12 24. End-to-end: one click, step by step
49:28 25. Demo 2 · DevTools: watching the request flow
51:27 26. Part 1 takeaways
53:26 27. Part 2
54:14 28. Spring Boot layers
56:40 29. The REST controller
59:00 30. Database schema: one category, many tasks
1:01:16 31. CORS and same origin
1:03:37 32. Deployment: Docker on a public server
1:05:46 33. Part 3
1:06:56 34. Why a framework? Vanilla JS vs Angular
1:08:57 35. Angular CLI and project structure
1:11:14 36. Components: class + template + selector
1:13:29 37. Templates: bindings and control flow
1:15:36 38. Component communication: input() and output()
1:17:42 39. Signals: reactive state
1:19:53 40. Services and dependency injection
1:22:01 41. From main.ts to pixels: how Angular starts
1:24:23 42. HttpClient and Observables
1:26:41 43. Error handling: user-friendly messages
1:28:45 44. Routing and lazy loading
1:31:00 45. Reactive forms and validation
1:33:05 46. Configuration: providers and the dev proxy
1:35:18 47. Demo 3 · The Angular client
1:37:22 48. Part 4
1:38:01 49. Testing the service with HttpTestingController
1:40:16 50. Testing a component and pure logic
1:42:26 51. Verification results
1:44:26 52. Demo 4 · Running the tests and the build
1:46:21 53. Build and deployment of the Angular client
1:48:40 54. Vanilla JS vs Angular: the same features, measured
1:50:56 55. Troubleshooting guide
1:52:58 56. Security checklist for web frontends
1:55:07 57. Known limitations and next steps
1:57:13 58. Summary
1:59:16 59. References
2:00:43 60. Thank you
```

## Architecture

![Architecture](doc/architecture.png)

- **Browser** loads either the plain JavaScript frontend (served by Spring Boot, same origin) or the Angular client (`ng serve` on `localhost:4200` with a proxy to the API).
- **Spring Boot 3.5 / Java 21** REST API under `/api/v1`: `TaskController`, `CategoryController`, Spring Data JPA repositories, global exception handler returning `{ "timestamp", "message" }`.
- **PostgreSQL 15**: tables `categories` and `tasks`, one-to-many via `tasks.category_id → categories.id` (`ON DELETE SET NULL`).
- **Deployment**: Docker Compose (application + PostgreSQL with a volume) on a public server, HTTPS at `https://jajakoob.coffeedev.dev`.

## Demonstrated projects

### 1. Task Manager backend + plain JavaScript frontend – `examples/task-manager-backend`

Prerequisites: JDK 21 and PostgreSQL 15, or Docker.

```bash
cd examples/task-manager-backend
cp .env.example .env              # set POSTGRES_PASSWORD
docker compose up --build         # app on http://localhost:8080
```

Without Docker: create the database, run `database.sql`, set `POSTGRES_HOST`, `POSTGRES_PORT`, `POSTGRES_DB`, `POSTGRES_USER`, `POSTGRES_PASSWORD`, then `./gradlew bootRun` (Windows: `gradlew.bat bootRun`).
Note: `docker-compose.yml` expects the external Docker network `jajakoob_net` used on the server; create it with `docker network create jajakoob_net` or remove the `networks` section for a local run.
See [examples/task-manager-backend/README.md](examples/task-manager-backend/README.md).

### 2. Angular client – `examples/angular-frontend`

Prerequisites: Node.js 22 and npm.

```bash
cd examples/angular-frontend
npm ci
npm start                         # http://localhost:4200, proxy → https://jajakoob.coffeedev.dev
npm test -- --watch=false         # 11 tests, Vitest
npm run build                     # dist/angular-frontend/browser/
```

See [examples/angular-frontend/README.md](examples/angular-frontend/README.md).

## API and database

| Method | Endpoint | Success | Errors |
|---|---|---|---|
| GET | `/api/v1/tasks` (`?category_id=1&completed=false`) | 200 | 500 |
| POST | `/api/v1/tasks` | 201 | 400 (empty title, unknown category) |
| PATCH | `/api/v1/tasks?id=5` | 200 | 400, 404 |
| DELETE | `/api/v1/tasks?id=5` | 204 | 404 |
| GET | `/api/v1/categories` | 200 | – |
| POST | `/api/v1/categories` | 201 | 400, 409 (duplicate) |

Example:

```bash
curl -X POST https://jajakoob.coffeedev.dev/api/v1/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Record the video","description":null,"category_id":1}'
```

```json
{"id":12,"title":"Record the video","description":null,"completed":false,
 "category_id":1,"category_name":"University","created_at":"2026-12-06T15:20:11Z"}
```

Schema: [examples/task-manager-backend/database.sql](examples/task-manager-backend/database.sql)

```sql
SELECT t.title, c.name
FROM tasks t LEFT JOIN categories c ON c.id = t.category_id;
```

## Verification

| Check | Command | Result |
|---|---|---|
| Angular unit tests | `npm test -- --watch=false` | 11 passed (4 files: service, form, task item, statistics) |
| Angular production build | `npm run build` | initial bundle ≈ 287 kB raw / ≈ 78 kB transfer, 5 lazy chunks |
| Manual scenario | see `examples/angular-frontend/README.md` | list, filters, create/edit/delete, validation, statistics, persistence |

Screenshots (`doc/`): **TODO – add real screenshots** from your own run:
`application-running.png` (deployed app), `angular-client.png` (localhost:4200),
`api-requests.png` (DevTools Network tab with PATCH/POST), `tests-passing.png` (`npm test` output), `build-output.png` (`npm run build` output).

## Known limitations

- The plain JS client reads `payload.error`, but the API returns `message`, so it shows a generic error text.
- The global exception handler uses `ex.getMessage()` (includes `400 BAD_REQUEST "…"`); `ex.getReason()` would be cleaner.
- There is no `GET /api/v1/tasks/{id}`; the Angular edit page finds the task in the list.
- The backend has only the default `contextLoads` test; MockMvc integration tests are the next step.

## References

- MDN Web Docs – HTML, CSS, JavaScript, Fetch API, HTTP: https://developer.mozilla.org
- Angular documentation: https://angular.dev
- RxJS: https://rxjs.dev
- Spring Boot / Spring Data JPA: https://spring.io/projects
- PostgreSQL documentation: https://www.postgresql.org/docs/
- Vitest: https://vitest.dev
- Course requirements: https://vistula.devlabs.pl/grading/
