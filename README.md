# TaskFlow — Full-Stack MERN To-Do Application

A modern, responsive SaaS-inspired task management application built with **React, Vite, Tailwind CSS, Node.js, Express, and MongoDB**.

## Features

- **JWT Authentication & Security**: User registration, login, logout, `bcrypt` password hashing (12 salt rounds), protected API endpoints, strict per-user task ownership, Helmet headers, CORS, and auth rate limiting.
- **Task Management**: Create, edit, delete (with confirmation modal), and toggle completion status; set priorities (`low`, `medium`, `high`), due dates, descriptions, and custom or preset categories.
- **Dashboard & Analytics**: Personalized greeting, current date, live counts for Total, Completed, Pending, Overdue, Today's, and Upcoming tasks, plus a visual completion progress bar and in-app due-date reminders.
- **Organization Views**: Sidebar navigation for Dashboard, My Tasks, Today, Upcoming, Completed, Important, Categories, and Settings.
- **Search, Filter & Sort**: Debounced live search across titles/descriptions, filters by priority, status, and category, and sorting by due date or creation date.
- **Theme & UX**: Light and dark mode persisted in `localStorage`, responsive desktop/tablet/mobile layout, empty states, loading spinners, and toast notifications.

## Project Structure

```
Todo Vibe Code/
├── client/                 # React + Vite + Tailwind CSS frontend
│   ├── src/
│   │   ├── components/     # Reusable common, layout, dashboard, and task components
│   │   ├── context/        # AuthContext, ThemeContext, ToastContext
│   │   ├── hooks/          # useTasks, useDebounce
│   │   ├── layouts/        # AppLayout shell
│   │   ├── pages/          # Login, Register, Dashboard, Tasks, Categories, Settings
│   │   ├── services/       # Axios client, authService, taskService
│   │   └── utils/          # Date and task formatting helpers
├── server/                 # Node.js + Express + Mongoose backend
│   ├── src/
│   │   ├── config/         # Environment validation & MongoDB connection
│   │   ├── controllers/    # Auth & Task HTTP handlers
│   │   ├── middleware/     # JWT auth, request validation, centralized error handler
│   │   ├── models/         # Mongoose User & Task schemas with indexes
│   │   ├── routes/         # Express REST routers (/api/auth, /api/tasks, /api/health)
│   │   ├── services/       # Business logic & MongoDB queries
│   │   └── utils/          # AppError, asyncHandler, JWT & date helpers
│   └── tests/              # Integration tests (node:test)
└── package.json            # Root helper scripts
```

## Running Locally

1. **Start MongoDB** (default `mongodb://127.0.0.1:27017/taskflow`).
   If running a standalone `mongod.exe` into the local `.mongodb-data` folder:
   ```powershell
   mongod --dbpath ".\.mongodb-data" --bind_ip 127.0.0.1 --port 27017
   ```
2. **Start the backend API** (`http://localhost:5000`):
   ```powershell
   npm run dev:server
   ```
3. **Start the frontend dev server** (`http://localhost:5173`):
   ```powershell
   npm run dev:client
   ```
4. **Run backend integration tests**:
   ```powershell
   npm test --prefix server
   ```
