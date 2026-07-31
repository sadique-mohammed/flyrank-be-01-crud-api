const express = require('express');
const swaggerUi = require('swagger-ui-express');
const { openapi } = require('./openapi');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

// ── In-memory task store ──────────────────────────────────────────────
let nextId = 4;
const tasks = [
  { id: 1, title: 'Set up project', done: true },
  { id: 2, title: 'Build CRUD endpoints', done: false },
  { id: 3, title: 'Add Swagger docs', done: false }
];

// ── Helpers ───────────────────────────────────────────────────────────
function parseTaskId(value) {
  const id = Number.parseInt(value, 10);
  return Number.isInteger(id) && id > 0 ? id : null;
}

function sendError(res, statusCode, message) {
  return res.status(statusCode).json({ error: message });
}

// ── Routes ────────────────────────────────────────────────────────────
app.get('/', (req, res) => {
  res.json({
    name: 'Task API',
    version: '1.0',
    endpoints: ['/tasks']
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/tasks', (req, res) => {
  res.json(tasks);
});

app.get('/tasks/:id', (req, res) => {
  const id = parseTaskId(req.params.id);
  if (id === null) {
    return sendError(res, 400, 'Task id must be a positive integer');
  }

  const task = tasks.find((t) => t.id === id);
  if (!task) {
    return sendError(res, 404, `Task ${id} not found`);
  }

  res.json(task);
});

app.post('/tasks', (req, res) => {
  const title = req.body?.title;
  if (typeof title !== 'string' || !title.trim()) {
    return sendError(res, 400, 'title is required and must be a non-empty string');
  }

  const task = { id: nextId++, title: title.trim(), done: false };
  tasks.push(task);
  res.status(201).json(task);
});

app.put('/tasks/:id', (req, res) => {
  const id = parseTaskId(req.params.id);
  if (id === null) {
    return sendError(res, 400, 'Task id must be a positive integer');
  }

  const task = tasks.find((t) => t.id === id);
  if (!task) {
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

  if (hasTitle) task.title = body.title.trim();
  if (hasDone) task.done = body.done;

  res.json(task);
});

app.delete('/tasks/:id', (req, res) => {
  const id = parseTaskId(req.params.id);
  if (id === null) {
    return sendError(res, 400, 'Task id must be a positive integer');
  }

  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) {
    return sendError(res, 404, `Task ${id} not found`);
  }

  tasks.splice(index, 1);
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
