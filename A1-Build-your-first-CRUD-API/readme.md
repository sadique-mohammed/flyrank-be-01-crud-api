# Assignment 1 — BE-01: Build your first CRUD API

A small **in-memory** CRUD API for a to-do list, built with Express.

> Data lives in a plain JavaScript array — restarting the server resets everything.

---

## Run

```bash
npm install
npm start
```

Server runs at `http://localhost:3000`.

---

## Endpoints

| Method | Path          | Description    |
| ------ | ------------- | -------------- |
| GET    | /             | API metadata   |
| GET    | /health       | Health check   |
| GET    | /tasks        | List all tasks |
| GET    | /tasks/:id    | Get one task   |
| POST   | /tasks        | Create a task  |
| PUT    | /tasks/:id    | Update a task  |
| DELETE | /tasks/:id    | Delete a task  |
| GET    | /openapi.json | OpenAPI spec   |
| GET    | /docs         | Swagger UI     |

---

## Swagger UI Screenshot

![Swagger UI](./screenshot.png)

---

## Example request

```bash
curl -i -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Buy milk"}'
```

Expected response:

```bash
HTTP/1.1 201 Created
Content-Type: application/json; charset=utf-8

{"id":4,"title":"Buy milk","done":false}
```

---

## Folder Structure

```
A1-Build-your-first-CRUD-API/
├── src/
│   ├── index.js      # Express server with in-memory task store
│   └── openapi.js    # OpenAPI 3.0 spec
├── package.json
├── .gitignore
├── screenshot.png     # Swagger UI screenshot
└── readme.md          # ← you are here
```

---

## Notes

- Data is stored **in memory only** — no database.
- Restarting the server resets the task list to the 3 seed tasks.
- Swagger UI is available at `/docs`.
