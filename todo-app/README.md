# Todo App

A full-stack Todo application built with React (frontend) and Node.js + Express (backend). Data is stored in a local JSON file.

---

## Tech Stack

| Layer    | Technology                  |
|----------|-----------------------------|
| Frontend | React 18, React Router v6   |
| Backend  | Node.js, Express.js         |
| Storage  | JSON file (todos.json)      |

---

## Project Structure

```
todo-app/
├── frontend/         # React application
│   └── src/
│       ├── pages/
│       │   ├── TodoList.js     # Page 1 — all todos
│       │   └── TodoDetail.js   # Page 2 — single todo
│       ├── components/
│       │   └── TodoForm.js     # Add / Edit modal form
│       ├── api/
│       │   └── todos.js        # API call helpers
│       ├── App.js              # Routing setup
│       └── index.css           # Global styles
│
├── backend/          # Express API
│   ├── index.js               # Server entry point
│   ├── routes/
│   │   ├── todos.js           # CRUD route handlers
│   │   └── store.js           # File read/write helper
│   └── data/
│       └── todos.json         # Persisted todo data
│
├── README.md
└── FEATURES.md
```

---

## Getting Started

### Prerequisites
- Node.js v16 or above
- npm

---

### 1. Start the Backend

```bash
cd backend
npm install
npm start
```

Server runs at: `http://localhost:5000`

---

### 2. Start the Frontend

Open a new terminal:

```bash
cd frontend
npm install
npm start
```

App opens at: `http://localhost:3000`

---

## API Endpoints

| Method | Endpoint          | Description          |
|--------|-------------------|----------------------|
| GET    | /api/todos        | Get all todos        |
| GET    | /api/todos/:id    | Get a single todo    |
| POST   | /api/todos        | Create a new todo    |
| PUT    | /api/todos/:id    | Update a todo        |
| DELETE | /api/todos/:id    | Delete a todo        |

---

## Pages

| Page        | Route         | Description                                      |
|-------------|---------------|--------------------------------------------------|
| Todo List   | `/`           | Shows all todos with filters, search, and actions |
| Todo Detail | `/todo?id=:id`| Shows full details of a single todo by its ID    |

See [FEATURES.md](./FEATURES.md) for a full list of features.
