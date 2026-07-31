# FlyRank BE-04: Auth — Login & Protect

A secure API using Supabase Authentication, featuring signup, login, protected routes via JWT verification, and an auth middleware guard.

## Environment Variables

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Fill in your Supabase project URL and anon key in `.env`.

## Run

```bash
npm install
npm start
```

Server runs at `http://localhost:3000`.

## Endpoints

| Method | Path                   | Auth Required | Description                 |
| ------ | ---------------------- | ------------- | --------------------------- |
| POST   | `/auth/signup`         | No            | Create a new user account   |
| POST   | `/auth/login`          | No            | Authenticate & return a JWT |
| POST   | `/auth/logout`         | Yes           | End the user's session      |
| GET    | `/protected/profile`   | Yes           | Read private profile data   |
| GET    | `/protected/dashboard` | Yes           | Read private dashboard data |
| GET    | `/public/info`         | No            | Read public, open data      |

## Example Request

```bash
curl -i -X POST http://localhost:3000/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

Expected response:

```http
HTTP/1.1 201 Created
Content-Type: application/json; charset=utf-8

{
  "id": "user-uuid-here",
  "aud": "authenticated",
  "role": "authenticated",
  "email": "test@example.com",
  "created_at": "..."
}
```

## Swagger UI

Swagger UI is available at `/docs`. It includes a bearer authentication scheme. Click the "Authorize" padlock on protected routes to paste your JWT access token.

![Swagger UI — Bearer Auth](./auth-swagger-screenshot.png)
