# DevPulse ⚡ | AI-Powered Project & Task Management SaaS

DevPulse is a full-stack, production-grade Project & Task Management system with interactive Kanban boards, productivity analytics, AI project/task summarization & smart recommendations, team/assignee filters, JWT authentication, and responsive modern dark/light UI.

![DevPulse Tech Stack](https://img.shields.io/badge/Tech%20Stack-React%20%7C%20Vite%20%7C%20Express%20%7C%20Node.js%20%7C%20MongoDB-6366f1)
![License](https://img.shields.io/badge/License-MIT-emerald)

---

## 🌟 Main Features

1. **Interactive Kanban Board**: 4 status columns (`To Do`, `In Progress`, `Code Review`, `Completed`), drag/move status buttons, subtask progress bars, tags, and priority badges.
2. **AI Task Decomposition**: Built-in intelligent AI engine (`/api/ai/suggest-subtasks`) that decomposes complex feature specs into actionable 3-5 subtasks automatically.
3. **AI Project Health Audit**: Evaluates sprint metrics, completion rates, bottleneck risks, and actionable recommendations in the AI Studio Hub.
4. **Productivity & Visual Analytics**: Interactive Recharts graphs rendering 7-day velocity timelines, status distribution pie charts, priority breakdown, and team workload.
5. **JWT Authentication & Profile Management**: Secure token authentication, bcrypt password hashing, and user profile management with instant demo credentials (`alex@devpulse.io`).
6. **Modern Dark/Light Glassmorphic UX**: Sleek responsive design for desktop, tablet, and mobile viewports with toast notifications.

---

## 🛠️ Technology Stack

- **Frontend**: React 18, Vite, Lucide Icons, Recharts, Custom Glassmorphic CSS Design System.
- **Backend**: Node.js, Express.js, JWT, bcryptjs, Express Validator, CORS.
- **Database**: MongoDB with Mongoose (with automatic fallback to local persistent data store when MongoDB is offline).

---

## 🚀 Getting Started Locally

### Prerequisites

- Node.js (v18+) & NPM

### Installation

1. **Clone the repository**:
   ```bash
   git clone <REPOSITORY_URL>
   cd jeeva
   ```

2. **Install Dependencies**:
   ```bash
   # Install root, server, and client dependencies
   npm run install-all
   ```

3. **Environment Setup**:
   Create a `.env` file in the root directory:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://127.0.0.1:27017/devpulse
   JWT_SECRET=devpulse_super_secret_jwt_key_2026
   ```

4. **Run Development Mode**:
   ```bash
   # Start the Express API server (Port 5000)
   npm run server

   # In a second terminal window, start the React Vite frontend (Port 3000)
   npm run client
   ```

5. **Build Production Version**:
   ```bash
   npm run build
   ```

---

## 🔑 Demo Account Credentials

- **Email**: `alex@devpulse.io`
- **Password**: `demo1234`

---

## 📡 API Endpoints Summary

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Register new developer account |
| `POST` | `/api/auth/login` | Authenticate user & return JWT token |
| `GET` | `/api/auth/me` | Get active user profile |
| `GET` | `/api/tasks` | Get all tasks (supports query filtering) |
| `POST` | `/api/tasks` | Create a new task |
| `PUT` | `/api/tasks/:id` | Update task details |
| `PATCH` | `/api/tasks/:id/status` | Move task across Kanban columns |
| `PATCH` | `/api/tasks/:id/subtasks/:subtaskId` | Toggle subtask completed status |
| `DELETE` | `/api/tasks/:id` | Delete a task |
| `POST` | `/api/ai/suggest-subtasks` | AI auto-generate subtask breakdown |
| `POST` | `/api/ai/summarize-project` | AI project health audit |
| `GET` | `/api/analytics` | Productive velocity & workload metrics |

---

## 🔒 Security & Git Safety

Secrets, environment configuration (`.env`), build artifacts (`dist/`), and dependencies (`node_modules/`) are strictly excluded via `.gitignore`.
