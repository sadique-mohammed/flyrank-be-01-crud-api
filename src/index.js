const express = require('express');
const swaggerUi = require('swagger-ui-express');
const { openapi } = require('./openapi');
const db = require('./db');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

function parseTaskId(value) {
  const id = Number.parseInt(value, 10);
  return Number.isInteger(id) && id > 0 ? id : null;
}

function sendError(res, statusCode, message) {
  return res.status(statusCode).json({ error: message });
}

function rowToTask(row) {
  return { id: row.id, title: row.title, done: row.done === 1 };
}

app.get('/', (req, res) => {
  res.json({
    name: 'Task API',
    version: '2.0',
    endpoints: ['/tasks']
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/tasks', (req, res) => {
  const rows = db.prepare('SELECT * FROM tasks').all();
  res.json(rows.map(rowToTask));
});

app.get('/tasks/:id', (req, res) => {
  const id = parseTaskId(req.params.id);
  if (id === null) {
    return sendError(res, 400, 'Task id must be a positive integer');
  }

  const row = db.prepare('SELECT * FROM tasks WHERE id = ?').get(id);
  if (!row) {
    return sendError(res, 404, `Task ${id} not found`);
  }

  res.json(rowToTask(row));
});

app.post('/tasks', (req, res) => {
  const title = req.body?.title;
  if (typeof title !== 'string' || !title.trim()) {
    return sendError(res, 400, 'title is required and must be a non-empty string');
  }

  const result = db.prepare('INSERT INTO tasks (title, done) VALUES (?, 0)').run(title.trim());
  const task = db.prepare('SELECT * FROM tasks WHERE id = ?').get(result.lastInsertRowid);
  res.status(201).json(rowToTask(task));
});

app.put('/tasks/:id', (req, res) => {
  const id = parseTaskId(req.params.id);
  if (id === null) {
    return sendError(res, 400, 'Task id must be a positive integer');
  }

  const existing = db.prepare('SELECT * FROM tasks WHERE id = ?').get(id);
  if (!existing) {
    return sendError(res, 404, `Task ${id} not found`);
  }

  const body = req.body ?? {};
  const hasTitle = Object.prototype.hasOwnProperty.call(body, 'title');
  const hasDone = Object.prototype.hasOwnProperty.call(body, 'done');

  if (!hasTitle && !hasDone) {
    return sendError(res, 400, 'Provide title and/or done in the request body');
  }

  if (hasTitle && (typeof body.title !== 'string' || !body.title.trim())) {
    return sendError(res, 400, 'title must be a non-empty string');
  }

  if (hasDone && typeof body.done !== 'boolean') {
    return sendError(res, 400, 'done must be a boolean');
  }

  const newTitle = hasTitle ? body.title.trim() : existing.title;
  const newDone = hasDone ? (body.done ? 1 : 0) : existing.done;

  db.prepare('UPDATE tasks SET title = ?, done = ? WHERE id = ?').run(newTitle, newDone, id);
  const updated = db.prepare('SELECT * FROM tasks WHERE id = ?').get(id);
  res.json(rowToTask(updated));
});

app.delete('/tasks/:id', (req, res) => {
  const id = parseTaskId(req.params.id);
  if (id === null) {
    return sendError(res, 400, 'Task id must be a positive integer');
  }

  const existing = db.prepare('SELECT id FROM tasks WHERE id = ?').get(id);
  if (!existing) {
    return sendError(res, 404, `Task ${id} not found`);
  }

  db.prepare('DELETE FROM tasks WHERE id = ?').run(id);
  res.status(204).send();
});

app.get('/openapi.json', (req, res) => {
  res.json(openapi);
});

app.use('/docs', swaggerUi.serve, swaggerUi.setup(openapi, { explorer: true }));

app.use((req, res) => {
  sendError(res, 404, 'Route not found');
});

app.listen(port, () => {
  console.log(`Task API listening on http://localhost:${port}`);
});
