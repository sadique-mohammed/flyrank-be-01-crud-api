const Database = require('better-sqlite3');
const path = require('path');

const db = new Database(path.join(__dirname, '..', 'tasks.db'));

// Create the table if it doesn't exist yet
db.prepare(`
  CREATE TABLE IF NOT EXISTS tasks (
    id    INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT    NOT NULL,
    done  INTEGER NOT NULL DEFAULT 0
  )
`).run();

// Seed 3 initial tasks only when the table is empty
const { count } = db.prepare('SELECT COUNT(*) AS count FROM tasks').get();
if (count === 0) {
  const insert = db.prepare('INSERT INTO tasks (title, done) VALUES (?, ?)');
  insert.run('Set up project', 1);
  insert.run('Build CRUD endpoints', 0);
  insert.run('Add Swagger docs', 0);
}

module.exports = db;
