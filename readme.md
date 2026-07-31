# FlyRank Backend Track

A to-do list API built across two assignments for the FlyRank Backend AI Engineering track.

Each assignment lives in its own self-contained folder with its own `package.json`, source code, and README.

---

## Assignments

| #  | Folder                                                         | Description                                  |
| -- | -------------------------------------------------------------- | -------------------------------------------- |
| A1 | [`A1-Build-your-first-CRUD-API/`](./A1-Build-your-first-CRUD-API)       | In-memory CRUD API (no database)             |
| A2 | [`A2-Connecting-to-the-database/`](./A2-Connecting-to-the-database)     | Same API, now backed by SQLite for persistence |

---

## Folder Structure

```
flyrank-bankend-track/
├── A1-Build-your-first-CRUD-API/    # Assignment 1 — in-memory
│   ├── src/
│   │   ├── index.js
│   │   └── openapi.js
│   ├── package.json
│   ├── .gitignore
│   ├── screenshot.png
│   └── readme.md
│
├── A2-Connecting-to-the-database/   # Assignment 2 — SQLite
│   ├── src/
│   │   ├── index.js
│   │   ├── db.js
│   │   └── openapi.js
│   ├── package.json
│   ├── .gitignore
│   ├── screenshot.png
│   ├── db-screenshot.png
│   └── readme.md
│
└── readme.md                        # ← you are here
```

---

## Quick Start

```bash
# Assignment 1
cd A1-Build-your-first-CRUD-API
npm install
npm start

# Assignment 2
cd A2-Connecting-to-the-database
npm install
npm start
```

Both servers run at `http://localhost:3000`. See each folder's README for full details.
