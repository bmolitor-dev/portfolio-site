# Developer Portfolio Platform

> The live portfolio now uses a static Next.js export on Vercel Hobby. Project
> content lives in `frontend/data/projects.json`; AWS and a database are no longer
> required to build or serve the site. See [frontend setup and content editing](frontend/README.md).
> The sections below document the original full-stack implementation retained in this repository.

A production-style full-stack developer portfolio platform built with Spring Boot, PostgreSQL, and Next.js.

The project uses a REST API-driven architecture where project data is stored in a PostgreSQL database and delivered through a Spring Boot backend to a modern Next.js frontend.

Rather than serving static portfolio pages, the system functions more like a lightweight content management platform for software projects.

---

## Architecture Overview

The application is split into two primary services:

### Backend
- Java
- Spring Boot
- Spring Data JPA
- PostgreSQL
- Hibernate
- Flyway

### Frontend
- Next.js
- React
- TypeScript
- TailwindCSS

The frontend consumes project data from the backend API and dynamically renders project pages using Markdown content stored in the database.

---

## Features

### Backend Features

- RESTful API built with Spring Boot
- Layered backend architecture
- PostgreSQL persistence layer
- DTO-based API responses
- Pagination support
- Flyway database migrations
- Markdown-based project content
- Consistent API response wrapping

### Frontend Features

- Next.js App Router
- Dynamic project routes
- Server Component data fetching
- TypeScript type safety
- Markdown rendering with React Markdown
- Responsive UI with TailwindCSS

---

## Example API Endpoints

```http
GET /api/projects
GET /api/projects/{slug}
```

Example response:

```json
{
  "items": [
    {
      "slug": "gtcraft",
      "title": "GTCraft – Minecraft-Style Sandbox Game",
      "tags": ["C++", "OpenGL", "Game Development"],
      "createdAt": "2026-03-02T01:45:04Z"
    }
  ],
  "pageNum": 0,
  "size": 20,
  "totalItems": 1,
  "totalPages": 1,
  "hasNext": false
}
```

---

## Frontend Routing

Example project route:

```text
/projects/gtcraft
```

Project pages are rendered dynamically by retrieving project data from the backend API and rendering Markdown content through the frontend.

---

## Repository Structure

```text
.
├── .github/
├── .idea/
├── .postman/
├── backend/
│   ├── .mvn/wrapper/
│   ├── src/
│   │   ├── main/
│   │   └── test/java/com/brandon/molitor/
│   ├── .dockerignore
│   ├── .gitattributes
│   ├── .gitignore
│   ├── Dockerfile
│   ├── mvnw
│   ├── mvnw.cmd
│   └── pom.xml
├── frontend/
│   ├── app/
│   ├── components/
│   ├── data/
│   ├── public/
│   ├── src/lib/
│   ├── README.md
│   ├── eslint.config.mjs
│   ├── next-env.d.ts
│   ├── next.config.ts
│   ├── package-lock.json
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   └── tsconfig.json
├── postman/
├── .gitignore
├── OLD_gitignore
├── README.md
└── docker-compose.yml
```

---

## Technology Stack

### Backend
- Java
- Spring Boot
- Spring Data JPA
- PostgreSQL
- Hibernate
- Flyway
- Maven

### Frontend
- Next.js
- React
- TypeScript
- TailwindCSS
- React Markdown

---

## Running the Project

### Backend

```bash
cd backend
./mvnw spring-boot:run
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## Design Goals

This project was designed to explore:

- REST API architecture
- Backend service layering
- Database-driven applications
- API/frontend integration
- Dynamic content rendering
- Full-stack application structure
- Production-style application organization

---

## Future Improvements

- Authentication and authorization
- Admin dashboard for project management
- Image upload support
- Project search and filtering
- Dockerized deployment
- CI/CD integration
- Cloud deployment infrastructure

---

## Status

Actively maintained, with future features to be added as needed.
