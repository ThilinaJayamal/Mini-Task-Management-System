# Mini Task Management System (Frontend)

Frontend implementation of the Mini Task Management System using Next.js.

This app supports:
- User registration and login
- JWT-based session handling
- Task CRUD operations
- Task filters by status and priority
- Mark task as completed
- Pagination and sorting (due date / priority)
- Loading and error states

## Tech Stack

- Next.js (App Router)
- TypeScript
- Axios
- Plain CSS

## Project Structure

```text
app/
	login/page.tsx
	register/page.tsx
	tasks/page.tsx
	globals.css
components/
	auth/AuthForm.tsx
	tasks/TaskForm.tsx
	tasks/TaskList.tsx
lib/
	api/client.ts
	api/auth.ts
	api/tasks.ts
	config.ts
	storage.ts
types/
	auth.ts
	task.ts
```

## Environment Variables

Create `.env.local` using `.env.example`.

Required keys:

```bash
NEXT_PUBLIC_API_BASE_URL=http://localhost:8080
```

## Setup Instructions

1. Install dependencies:

```bash
npm install
```

2. Configure `.env.local` with your backend URL and paths.

3. Start the development server:

```bash
npm run dev
```

4. Open:

```text
http://localhost:3000
```

## Backend Integration Notes

### API Endpoints

**Authentication (no `/api` prefix):**
- `POST /auth/login` - Login with `{ email, password }`
- `POST /auth/signup` - Register with `{ fullName, email, password }`

**Auth Response:** `{ token: string, username: string, role: string }`
- Role format: `ROLE_ADMIN` or `ROLE_USER` (prefix stripped automatically)
- Token stored and sent as `Authorization: Bearer <token>`

**Tasks:**
- `POST /api/tasks` - Create task
- `GET /api/tasks/{id}` - Get task by ID
- `PUT /api/tasks/{id}` - Update task
- `DELETE /api/tasks/{id}` - Delete task
- `GET /api/task?page=0&size=10` - Get own tasks

## Database Schema (Backend Reference)

### users
- `id` (PK)
- `name`
- `email` (unique)
- `password` (hashed)
- `role` (`ADMIN`, `USER`)
- `created_at`
- `updated_at`

### tasks
- `id` (PK)
- `title`
- `description`
- `status` (`TODO`, `IN_PROGRESS`, `DONE`)
- `priority` (`LOW`, `MEDIUM`, `HIGH`)
- `due_date`
- `created_at`
- `updated_at`
- `user_id` (FK to users)

## API Documentation (Expected Endpoints)

Auth:
- `POST /auth/register`
- `POST /auth/login`

Tasks:
- `GET /tasks?page=<n>&size=<n>&status=<...>&priority=<...>&sort=<field>,<dir>`
- `POST /tasks`
- `PUT /tasks/{id}`
- `PATCH /tasks/{id}` (used to mark completed)
- `DELETE /tasks/{id}`

If your backend uses Swagger/OpenAPI, include the generated API docs URL in your combined repository README.

## Notes

- Secrets are read from environment variables and are not committed.
- `node_modules` and build folders are excluded via `.gitignore`.
