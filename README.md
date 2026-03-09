# Mini Task Management System

A full-stack web application designed to help users manage their daily tasks efficiently. The system features secure authentication, role-based access control, and comprehensive task management capabilities.

## 🚀 Project Overview

The system allows users to register, log in, and perform CRUD operations on tasks. It implements a clear separation between standard users and administrators:

* **USER:** Can create, view, update, and delete their own tasks.
* **ADMIN:** Has a high-level view of all tasks across the entire system.

### Key Features

* **JWT-based Authentication:** Secure session handling using JSON Web Tokens.
* **Task Management:** Full CRUD (Create, Read, Update, Delete) functionality.
* **Filtering & Sorting:** Filter tasks by status and priority; sort by due date or priority.
* **Pagination:** Optimized task loading for better performance.
* **Modern UI:** Built with Next.js (App Router) and Tailwind CSS.

---

## 🛠️ Tech Stack

* **Frontend:** Next.js, TypeScript, Axios, Tailwind CSS.
* **Backend:** Spring Boot, Spring Security, JWT, Spring Data JPA.
* **Database:** PostgreSQL.
* **Documentation:** Swagger/OpenAPI.

---

## ⚙️ Setup Instructions

### Prerequisites

* Node.js (v18+)
* Java JDK 17
* PostgreSQL Server
* Maven

### Database Configuration

1. Create a PostgreSQL database named `mtn`.
2. The backend is configured to connect with the following default credentials in `src/main/resources/application.properties`:
* **URL:** `jdbc:postgresql://localhost:5432/mtn`
* **Username:** `<your-username>`
* **Password:** `<your-db-password>`


3. Hibernate is set to `update` mode, so tables will be created automatically upon the first run.

### Backend Setup (Spring Boot)

1. Navigate to the `mtn` directory.
2. Ensure your PostgreSQL server is running.
3. Run the application using the Maven wrapper:
```bash
./mvnw spring-boot:run
```
---

## 🔑 Initial Admin Access

The system includes an `AdminUserInitializer` that automatically seeds a default administrator account upon the first application startup. This allows you to test Admin features immediately without manual database insertion.

### Default Credentials

| Field | Value |
| --- | --- |
| **Email** | `admin@example.com` |
| **Password** | `Admin@123` |
| **Role** | `ROLE_ADMIN` |

> [!TIP]
> The system checks for the existence of this email before creating the account to prevent duplicate entries on subsequent restarts.

---

### Frontend Setup (Next.js)

1. Navigate to the `mtn-client` directory.
2. Install dependencies:
```bash
npm install

```


3. Create a `.env.local` file in the root of the client directory:
```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8080

```


4. Start the development server:
```bash
npm run dev

```



---

## 📊 Database Schema

### `users` Table

| Column | Type | Description |
| --- | --- | --- |
| `id` | PK (Long) | Unique identifier |
| `full_name` | String | User's full name |
| `email` | String | Unique login email |
| `password` | String | Hashed password |
| `role` | Enum | `ROLE_ADMIN` or `ROLE_USER` |
| `created_at` | Timestamp | Account creation date |
| `updated_at` | Timestamp | Account last updated date |

### `tasks` Table

| Column | Type | Description |
| --- | --- | --- |
| `id` | PK (Long) | Unique identifier |
| `title` | String | Task title |
| `description` | String | Detailed description |
| `status` | Ordinal Enum | `TODO`, `IN_PROGRESS`, `DONE` |
| `priority` | Ordinal Enum | `LOW`, `MEDIUM`, `HIGH` |
| `due_date` | LocalDate | Deadline date |
| `user_id` | FK (Long) | Reference to the owner (User) |
| `created_at` | Timestamp | Account creation date |
| `updated_at` | Timestamp | Account last updated date |

---

## 📑 API Documentation

The backend includes integrated **Swagger UI** for API testing and documentation. Once the backend is running, access it at:
`http://localhost:8080/swagger-ui.html`

### Primary Endpoints

| Method | Endpoint | Description | Access |
| --- | --- | --- | --- |
| `POST` | `/auth/signup` | Register a new user | Public |
| `POST` | `/auth/login` | Authenticate and get JWT | Public |
| `GET` | `/api/tasks` | Get own paginated tasks | Auth User |
| `GET` | `/api/tasks/all` | Admin view of all tasks | Admin |
| `POST` | `/api/tasks` | Create a new task | Auth User |
| `PUT` | `/api/tasks/{id}` | Update a task | Owner |
| `DELETE` | `/api/tasks/{id}` | Remove a task | Owner |
| `GET` | `/api/user/me` | Get current user profile | Auth User |

---

## 📝 Environment Variables

Ensure the following keys are configured in your environment:

* **Frontend:** `NEXT_PUBLIC_API_BASE_URL`
* **Backend:** `jwt.secret`, `security.jwt.expiration-time`, `spring.datasource.url`, `spring.datasource.username`, `spring.datasource.password` (Configured in `application.properties`)
