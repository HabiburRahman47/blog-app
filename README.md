# Blog App

A full-stack blogging application built with **React** and **Spring Boot**. The application provides a public-facing blog platform where visitors can browse, search, and read blog posts by category, alongside an admin panel for managing blogs and categories.

This project is an MVP (Minimum Viable Product) intended for production deployment on a Linux server.

## Features

### Public Blog Platform

- View a list of published blog posts.
- View individual blog details.
- Browse available blog categories.
- View blog posts by category.
- Search blog posts.
- Navigate through paginated results.
- Display blog cover images.

### Admin Panel

- Secure admin authentication.
- Admin dashboard.
- Create, view, update, and delete blog posts.
- Upload and manage blog images.
- Create, update, and delete categories.
- Select categories when creating or editing blog posts.

### Security

- Spring Security authentication.
- Session-based authentication.
- CSRF protection.
- Protected admin routes.
- Credentialed frontend API requests.

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React |
| Build Tool | Vite |
| Styling | Tailwind CSS |
| Backend | Java, Spring Boot |
| Backend Security | Spring Security |
| Data Access | Spring Data JPA / Hibernate |
| Database | PostgreSQL |
| Database Migration | Flyway |
| API | REST API |
| Containerization | Docker |
| Version Control | Git |

## Architecture

The application follows a frontend-backend architecture.

```text
                 Visitors / Admin
                        |
                        v
                 React Frontend
                   (Vite)
                        |
                    HTTP/REST
                        |
                        v
                Spring Boot Backend
                        |
             +----------+----------+
             |          |          |
             v          v          v
          Security   Services   Controllers
             |          |          |
             +----------+----------+
                        |
                        v
                 Spring Data JPA
                        |
                        v
                   PostgreSQL

             Uploaded Blog Images
                        |
                        v
                Server Filesystem
```

## Project Structure

The repository is organized into separate frontend and backend applications.

```text
blog-app/
│
├── frontend/
│   ├── src/
│   │   ├── features/
│   │   ├── components/
│   │   ├── layouts/
│   │   └── ...
│   ├── package.json
│   └── ...
│
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       └── resources/
│   ├── uploads/
│   │   └── blogs/
│   ├── pom.xml
│   └── mvnw
│
├── .gitignore
└── README.md
```

*The structure above is a simplified overview.*

## Prerequisites

Install the following software before running the application:

- Java 21 or compatible project-supported JDK.
- Node.js and npm.
- PostgreSQL, or Docker to run PostgreSQL.
- Git.
- Maven (optional, because the backend includes Maven Wrapper).
- Docker and Docker Compose (optional).

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/HabiburRahman47/blog-app.git

cd blog-app
```

### 2. Configure the Database

Create a PostgreSQL database and database user.

Example:

```sql
CREATE DATABASE blog_db;

CREATE USER blog_user WITH PASSWORD 'your_password';

GRANT ALL PRIVILEGES ON DATABASE blog_db TO blog_user;
```

Configure the backend database connection using the application's Spring Boot configuration.

Make sure the database URL, username, and password match your PostgreSQL setup.

**Important:** Never commit production database credentials or secrets to Git.

### 3. Run the Backend

Open a terminal in the project root:

```bash
cd backend
```

Run the Spring Boot application:

```bash
./mvnw spring-boot:run
```

The backend is configured to serve the API on:

```text
http://localhost:8080
```

Database migrations are managed through Flyway.

### 4. Run the Frontend

Open another terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the frontend using the URL displayed by Vite, usually:

```text
http://localhost:5173
```

## API Overview

The backend exposes REST APIs under:

```text
/api/v1
```

### Public APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/v1/categories` | Get all categories |
| GET | `/api/v1/categories/{slug}` | Get category details |
| GET | `/api/v1/blogs` | Get paginated blog posts |
| GET | `/api/v1/blogs/{slug}` | Get individual blog details |

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/v1/auth/csrf` | Get CSRF token |
| POST | `/api/v1/auth/login` | Admin login |
| GET | `/api/v1/auth/me` | Get authenticated user |

### Admin APIs

**Blog Management**

```text
/api/v1/admin/blogs
```

Supports blog creation, listing, updating, and deletion.

**Category Management**

```text
/api/v1/admin/categories
```

Supports category creation, updating, and deletion.

*The tables describe the main API routes; consult the backend controllers for exact request and response structures.*

## Image Management

Blog images are uploaded through the backend and stored on the server filesystem.

Current upload directory:

```text
backend/uploads/blogs/
```

Images are served through:

```text
/uploads/blogs/{filename}
```

For production deployment, the upload directory must be persistent. Do not store uploaded images only inside a temporary container filesystem.

## Production Deployment Considerations

Before deploying to a production server, verify the following:

- Configure production database credentials securely.
- Use a production-specific Spring Boot configuration.
- Configure the frontend to communicate with the production backend.
- Configure HTTPS.
- Configure Nginx or another reverse proxy.
- Preserve session cookies and CSRF protection.
- Configure persistent storage for uploaded images.
- Restrict access to administrative endpoints.
- Configure database backups.
- Keep application secrets outside the Git repository.
- Verify database migrations and application startup.

## Development Status

**Project stage: MVP development completed; deployment preparation in progress.**

The current scope is focused on stabilizing and deploying the existing application. New feature development is paused during deployment preparation.

## Author

**Habibur Rahman**

GitHub: [HabiburRahman47](https://github.com/HabiburRahman47)
