# Copilot / AI Agent Instructions for WebApiWithAngular

Short, targeted guidance to help an AI coding agent be immediately productive in this repository.

- **Project type:** Angular application (Angular CLI v19). See README for CLI commands.
- **Entry files:** app bootstrap uses `src/app/app.config.ts` (provides router, zone change detection, and HTTP client).

- **Big picture architecture:**
  - Frontend-only Angular SPA under `src/` that talks to a separate Web API backend.
  - Minimal routing (see `src/app/app.routes.ts` — empty routes by default). Add routes there.
  - HTTP integration centralized in services under `src/app/` (example: `ConserviceService`).

- **Key integration points & examples:**
  - Backend base URL is hard-coded in `src/app/conservice.service.ts` as `http://localhost:63809/api/API/`.
    - Endpoint usage example: `postStudent_table()` posts to `endpoint + "post_studenttable"`.
    - If you change environment or host, update this constant (there is no environment abstraction yet).
  - Component example: `src/app/insert-db/insert-db.component.ts` is implemented as a standalone-style component
    by importing `FormsModule` directly in the `@Component({ imports: [...] })` metadata and using `@Input()`
    for `studentData`.

- **Project-specific conventions and patterns**
  - Standalone component pattern: components may include `imports: [FormsModule]` in their decorator instead of relying on a module file. Preserve this pattern when adding components.
  - Services are provided in root via `@Injectable({ providedIn: 'root' })`.
  - Simple typed interfaces are used for DTOs (example `student_table` in `conservice.service.ts`). Prefer using those interfaces when constructing requests.

- **Developer workflows / commands**
  - Start dev server: `ng serve` (README). The VS Code workspace also exposes an npm `start` task.
  - Run tests: `ng test` or use the workspace npm `test` task.
  - Build for production: `ng build`.

- **When editing code, follow these concrete rules:**
  - If changing HTTP endpoints, update `src/app/conservice.service.ts` and run `ng serve` to test frontend requests.
  - When adding routes, edit `src/app/app.routes.ts` and ensure `appConfig` in `src/app/app.config.ts` provides `provideRouter(routes)`.
  - Keep the standalone `imports` pattern for components that already declare `imports` in their `@Component` decorator.

- **Files to inspect for context or changes**
  - [src/app/app.config.ts](../src/app/app.config.ts)
  - [src/app/app.routes.ts](../src/app/app.routes.ts)
  - [src/app/conservice.service.ts](../src/app/conservice.service.ts)
  - [src/app/insert-db/insert-db.component.ts](../src/app/insert-db/insert-db.component.ts)
  - [README.md](../README.md)

- **Typical small tasks an agent may be asked to do (how to proceed):**
  - Add a new component: use Angular CLI (`ng generate component name`) and preserve standalone `imports` pattern if applicable.
  - Wire a new API call: add method to service (follow `postStudent_table()` pattern), update constants for the endpoint, and test with `ng serve`.
  - Add route: append to `routes` in `src/app/app.routes.ts`, then verify navigation works in the running dev server.

- **Limitations / TODOs discovered (be conservative):**
  - No environment files or centralized config for backend URL — changing host requires editing service code.
  - Routing is empty; adding features will require explicit route additions.

If any part of this guidance is unclear or you want me to expand examples (e.g., add an environment config or convert components to module-based pattern), tell me which area to extend. 
