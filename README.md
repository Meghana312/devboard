# DevBoard - Full Stack Project Management Application

A Jira/ADO-style project management application built from scratch with a drag-and-drop Kanban board, real-time comments, JWT authentication, and a role-based user system.

## Tech Stack

**Frontend:** React, TypeScript, Redux-Saga, SCSS, Material UI, React Router

**Backend:** C# .NET 10, Entity Framework Core, JWT Authentication

**Database:** PostgreSQL

## Features

- 🔐 JWT-based authentication — register and login
- 📋 Drag-and-drop Kanban board with 5 columns (New, Active, Resolved, Testing, Closed)
- ✅ Full task management — create, edit, move, delete
- 💬 Real-time comment threads per task
- 👥 Role-based user system
- 🏗️ Monorepo-style frontend architecture with business/view component separation
- 🔄 Redux-Saga for async operations with dedicated service layer

## Project Structure
```
devboard/
├── DevBoard.UI/     # React + TypeScript frontend
├── DevBoard.API/    # C# .NET 10 REST API
└── DevBoard.DB/     # PostgreSQL schema
```

## Getting Started

### Prerequisites
- Node.js 18+
- .NET SDK 10
- PostgreSQL 18

### Database Setup
```sql
-- Run DevBoard.DB/schema.sql in your PostgreSQL instance
```

### Backend Setup
```bash
cd DevBoard.API
# Update appsettings.json with your database connection string and JWT secret
dotnet restore
dotnet run
```

### Frontend Setup
```bash
cd DevBoard.UI
npm install
npm run dev
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login |
| GET | /api/projects | Get all projects |
| POST | /api/projects | Create project |
| GET | /api/tasks/project/:id | Get tasks by project |
| POST | /api/tasks | Create task |
| PATCH | /api/tasks/:id/move | Move task to column |
| POST | /api/comments | Add comment |
