# FlyRank BE-01: Build your first CRUD API

A small in-memory CRUD API for a to-do list, built for the FlyRank Backend AI Engineering track.

## Run

```bash
npm install
npm start
```

Server runs at `http://localhost:3000`.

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

### Swagger UI Screenshot

![Swagger UI](./screenshot.png)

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

## Notes

- Data is stored in memory only.
- Restarting the server resets the task list.
- Swagger UI is available at `/docs`.
