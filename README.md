# FamilyBudget AI

A simple family budget and bill tracking application built with ASP.NET Core, React, PostgreSQL, and Docker.

FamilyBudget AI focuses on three core capabilities:

1. **Real-life financial records**  
   Manage incomes, expenses, bills, and categories.

2. **Real financial calculations**  
   Calculate total income, total expenses, remaining balance, and monthly summaries.

3. **Spending trends and warnings**  
   Analyze spending trends and provide warnings for increasing expenses and upcoming bills.

The project is implemented as a **monolithic application using Clean Architecture and SOLID principles** and is designed as an MVP.

## Technology Stack

- **Backend**: ASP.NET Core 8.0 (Clean Architecture)
- **Frontend**: React 18 + TypeScript (Vite)
- **Database**: PostgreSQL 15
- **Orchestration**: Docker Compose
- **Authentication**: JWT (BCrypt for password hashing)
- **API Documentation**: Swagger/OpenAPI

## Prerequisites

To run this project locally, you will need:

- [Docker Engine](https://www.docker.com/get-started) (v20.10+)
- [Docker Compose](https://docs.docker.com/compose/install/) (v2+)
- (Optional for local development without Docker)
  - [.NET SDK 8.0](https://dotnet.microsoft.com/download/dotnet/8.0)
  - [Node.js 18+](https://nodejs.org/) and npm
  - PostgreSQL 15+ (if not using Docker)

## Docker Compose Setup (Recommended)

The easiest way to run the application is using Docker Compose. This will start all services (API, frontend, database) with the correct configuration.

### 1. Clone the repository

```bash
git clone https://github.com/ilkaycanguder/family-budget.git
cd FamilyBudgetAI
```

### 2. Start the services

```bash
docker compose up -d --build
```

This command will:

- Build the Docker images for the API and frontend
- Start the API, frontend, and PostgreSQL containers
- Apply any pending database migrations (if configured)

### 3. Verify the services are running

- **Frontend**: http://localhost:18081
- **API (Swagger UI)**: http://localhost:18080/swagger
- **Health Check**: http://localhost:18080/health (returns `ok`)
- **API Base URL**: http://localhost:18080/api

### 4. Stop the services

```bash
docker compose down
```

### 5. View logs

```bash
docker compose logs -f
```

## Environment Variables

The following environment variables are used in the `docker-compose.yml` file. They are set automatically when you run `docker compose up`.

| Variable                               | Description                  | Example                                                                       |
| -------------------------------------- | ---------------------------- | ----------------------------------------------------------------------------- |
| `ASPNETCORE_ENVIRONMENT`               | ASP.NET Core environment     | `Development`                                                                 |
| `ConnectionStrings__DefaultConnection` | PostgreSQL connection string | `Host=db;Port=5432;Database=FamilyBudget;Username=postgres;Password=postgres` |
| `POSTGRES_USER`                        | PostgreSQL username          | `postgres`                                                                    |
| `POSTGRES_PASSWORD`                    | PostgreSQL password          | `postgres`                                                                    |
| `POSTGRES_DB`                          | PostgreSQL database name     | `FamilyBudget`                                                                |

> **Note**: JWT configuration (secret and expiry) is located in `backend/FamilyBudget.Api/appsettings.json` and can be overridden via environment variables if needed (e.g., `JWT_SECRET` and `JWT_EXPIRY_MINUTES`). The API container connects to the database using the service name `db` (as defined in compose). The frontend is served via nginx on port 80 inside the container, mapped to host port 18081.

## API Endpoint Reference

All API endpoints require authentication (JWT token) except for `/api/auth/register` and `/api/auth/login`.

### Authentication

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login and receive a JWT token

### Incomes

- `GET /api/Incomes` - Get all incomes for the current user
- `POST /api/Incomes` - Create a new income
- `DELETE /api/Incomes/{id}` - Delete an income by ID

### Expenses

- `GET /api/Expenses` - Get all expenses for the current user
- `POST /api/Expenses` - Create a new expense
- `DELETE /api/Expenses/{id}` - Delete an expense by ID

### Bills

- `GET /api/Bills` - Get all bills for the current user
- `POST /api/Bills` - Create a new bill
- `DELETE /api/Bills/{id}` - Delete a bill by ID
- `PUT /api/Bills/{id}/pay` - Mark a bill as paid

### Categories

- `GET /api/Categories` - Get all categories for the current user
- `POST /api/Categories` - Create a new category
- `DELETE /api/Categories/{id}` - Delete a category by ID

### Dashboard

- `GET /api/Dashboard?month={month}&year={year}` - Get dashboard summary for a specific month/year (includes total income, total expenses, remaining balance, spending trends, and financial warnings)

## Example curl Commands

### 1. Register a new user

```bash
curl -X POST http://localhost:18080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"securePassword123","name":"Test User"}'
```

### 2. Login and get a JWT token

```bash
curl -X POST http://localhost:18080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"securePassword123"}'
```

**Response** (example):

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "userId": "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
  "name": "Test User",
  "email": "user@example.com"
}
```

### 3. Get all incomes (authenticated)

```bash
curl -X GET http://localhost:18080/api/Incomes \
  -H "Authorization: Bearer <your-jwt-token-here>"
```

### 4. Create a new expense

```bash
curl -X POST http://localhost:18080/api/Expenses \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <your-jwt-token-here>" \
  -d '{"amount":25.50,"description":"Groceries","categoryId":"3fa85f64-5717-4562-b3fc-2c963f66afa6","date":"2026-08-15"}'
```

### 5. Get dashboard for current month

```bash
curl -X GET "http://localhost:18080/api/Dashboard" \
  -H "Authorization: Bearer <your-jwt-token-here>"
```

## Swagger UI

Interactive API documentation is available at:
http://localhost:18080/swagger

You can use Swagger to:

- Explore all available endpoints
- Test API calls directly from the browser
- Automatically attach JWT tokens to requests (using the "Authorize" button)

## Notes for GitHub Deployment

- This repository includes all source code, Dockerfiles, and the `docker-compose.yml` file.
- When deploying to GitHub (or any other Git platform), ensure that:
  - You do not commit sensitive information like actual JWT secrets or database passwords.
  - The `docker-compose.yml` uses environment variables that should be set in the deployment environment (e.g., GitHub Secrets, Docker Compose override file, or CI/CD pipeline).
- The `HOST_PORT` variable is not used in the current compose file; ports are fixed as shown above. If you need to change the host ports, modify the `docker-compose.yml` accordingly (but note it is locked in this project).
- The application is designed to run in a development environment with the provided compose file. For production, consider adjusting environment variables, using a production-ready PostgreSQL image, and enabling HTTPS.

## Troubleshooting

- **Database connection issues**: Ensure the `db` service is healthy. Check logs with `docker compose logs db`.
- **API not starting**: Check the API container logs for errors: `docker compose logs api`.
- **Frontend not loading**: Verify the frontend container is running and port 18081 is accessible.
- **JWT authentication failing**: Ensure the `JWT_SECRET` matches between services (only API uses it) and that the token is being sent correctly in the `Authorization` header.

---

Happy budgeting! 💰
