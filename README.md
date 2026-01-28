# TaskTracker Frontend

Simple Task Manager built with React + Vite using localStorage for persistence.

Features
- Login (email only, stores fake token in localStorage)
- Create, view, edit, delete tasks
- Tasks persisted to localStorage
- Toast notifications

Run

1. Install dependencies:

```bash
npm install
```

2. Start dev server:

```bash
npm run dev
```

The app will open at the URL printed by Vite (usually http://localhost:5173).

Notes
- This frontend uses localStorage for tasks. If you want to connect to the provided backend, you can adapt the utils to call your API endpoints instead.
