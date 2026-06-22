# TaskFlow – Simple Daily Task Manager

TaskFlow is a modern, responsive, and secure full-stack daily task manager. It provides user authentication, JWT-based security, and full CRUD task management with search and status filtering (All, Pending, Completed).

## Tech Stack

- **Frontend**: React + Vite + Tailwind CSS (v3) + Axios + React Router DOM
- **Backend**: Node.js + Express
- **Database & ORM**: SQLite + Prisma ORM (v6)
- **Authentication**: JWT (JSON Web Tokens) & bcryptjs (password hashing)

---

## Features

1. **User Authentication & Authorization**:
   - Secure sign up with validation.
   - Login with encrypted password comparison.
   - Route protection: redirection to login for unauthenticated users accessing `/dashboard`.
   - Secure logout.
2. **Dashboard Overview**:
   - Total, Completed, and Pending task statistic counts.
   - Dynamic task cards with checkboxes to toggle completion.
   - Task search bar filtering tasks by title/description on-the-fly.
   - Status filters (All, Pending, Completed).
   - Tasks are isolated; users can only see, create, edit, or delete their own tasks.
3. **CRUD Operations**:
   - Create, Read, Update (edit title, description, or status), and Delete tasks.

---

## Directory Structure

```
taskflow/
├── client/                     # Frontend Vite + React project
│   ├── src/
│   │   ├── components/         # Reusable UI components (Navbar, TaskCard, TaskForm, etc.)
│   │   ├── context/            # AuthContext provider
│   │   ├── pages/              # App views (Login, Register, Dashboard)
│   │   ├── services/           # API config using Axios
│   │   ├── App.jsx             # Router and Auth wrapper
│   │   └── index.css           # Styling with Tailwind
│   └── package.json
│
├── server/                     # Backend Node.js + Express + Prisma project
│   ├── prisma/
│   │   └── schema.prisma       # Database models
│   ├── src/
│   │   ├── controllers/        # Auth & Task business logic
│   │   ├── middleware/         # JWT verification middleware
│   │   ├── routes/             # Express routes
│   │   ├── db.js               # Prisma Client singleton
│   │   └── index.js            # Express app entry point
│   ├── .env                    # Local environment variables
│   └── package.json
│
└── README.md                   # Setup and usage guide
```

---

## Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed (v18 or higher recommended).

### 1. Backend Setup

1. Open a terminal and navigate to the `server/` directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create your `.env` file from the example:
   ```bash
   cp .env.example .env
   ```
   *(Note: On Windows PowerShell, use `copy .env.example .env`)*

4. Run the database migrations. This creates the local SQLite database (`dev.db`) and generates the Prisma client:
   ```bash
   npx prisma migrate dev --name init
   ```

5. Start the backend development server:
   ```bash
   npm run dev
   ```
   The backend will start running at `http://localhost:5000`.

---

### 2. Frontend Setup

1. Open a new terminal and navigate to the `client/` directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the frontend development server:
   ```bash
   npm run dev
   ```
   The frontend will start running at `http://localhost:5173`. Open this URL in your browser to view the application.

---

## API Endpoints

### Authentication
- `POST /api/auth/register` - Create a new user account.
- `POST /api/auth/login` - Authenticate an existing user and retrieve a JWT.

### Tasks (Protected - JWT Bearer token required)
- `GET /api/tasks` - Fetch all tasks for the logged-in user.
- `POST /api/tasks` - Create a new task.
- `PUT /api/tasks/:id` - Update a task (title, description, or completed status).
- `DELETE /api/tasks/:id` - Delete a task.
