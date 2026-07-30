# FlyRank Backend Track

A to-do list API built across two assignments for the FlyRank Backend AI Engineering track.

---

## Assignment 1 — BE-01: Build your first CRUD API

A small in-memory CRUD API for a to-do list.

### Run

```bash
npm install
npm start
```

Server runs at `http://localhost:3000`.

### Endpoints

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

### Swagger UI Screenshot

![Swagger UI](./screenshot.png)

### Example request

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

### Notes

- Data is stored in memory only.
- Restarting the server resets the task list.
- Swagger UI is available at `/docs`.

---

## Assignment 2 — BE-02: Connecting your CRUD to the database

The same CRUD API, now backed by a SQLite database for persistent storage.

### Run

```bash
npm install
npm start
```

Server runs at `http://localhost:3000`.

### Why SQLite?

- **Single file** — the entire database lives in one `tasks.db` file in the project root.
- **Zero setup** — no server to install or configure; Node opens the file automatically on start.
- **Survives restarts** — tasks written to `tasks.db` persist between server restarts, unlike the previous in-memory array.

### Database

The database file is `tasks.db` and lives at the project root.

- It is **created automatically** the first time you run `npm start` — no manual setup needed.
- It is listed in `.gitignore`, so each fresh clone starts with a clean, auto-generated database.
- On first run (empty database), three seed tasks are inserted automatically.

### Database Browser Screenshot

The screenshot below shows the `tasks` table open in DB Browser for SQLite, with the three seeded tasks visible:

![DB Browser — tasks table](./db-screenshot.png)

### Stage 4 — SQL Exploration

Query run directly against `tasks.db` using the SQLite CLI:

```sql
SELECT * FROM tasks WHERE done = 1;
```

Result:

```
1|Set up project|1
```

This returned the one task that had `done` set to `1` (true), confirming that the `done` column stores boolean values as integers (`0` / `1`) in SQLite.

### Example request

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

### Notes

- `tasks.db` is git-ignored — delete it and restart the server to get a clean slate with the 3 seed tasks.
- Swagger UI is available at `/docs`.
