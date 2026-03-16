# DevBoard.UI

A React + Redux Saga frontend application for managing projects and tasks with role-based permissions. Built with Vite, Material UI, and Redux with Sagas for side effects.

## 🚀 Features

- **Authentication** - Role-based access with Redux Sagas
- **Dynamic Role-Based Permissions** - Support for unlimited roles with flexible permission system
- **Project Management** - Organize and manage multiple projects
- **Task Management** - Create, update, delete tasks with drag-and-drop support
- **Comments System** - Add comments to tasks
- **Redux + Sagas** - State management with side effect handling
- **Responsive UI** - Built with Material UI (MUI)

## 📋 Project Structure

```
DevBoard.UI/
├── src/
│   ├── auth/                 # Authentication module
│   │   ├── AuthAction.ts
│   │   ├── AuthReducer.ts
│   │   ├── AuthSaga.ts
│   │   ├── AuthSelector.ts
│   │   ├── AuthService.ts
│   │   ├── AuthTypes.ts
│   │   └── components/
│   ├── projects/             # Projects module
│   │   ├── ProjectAction.ts
│   │   ├── ProjectReducer.ts
│   │   ├── ProjectSaga.ts
│   │   ├── ProjectSelector.ts
│   │   ├── ProjectService.ts
│   │   └── ProjectTypes.ts
│   ├── tasks/                # Tasks module
│   │   ├── TaskAction.ts
│   │   ├── TaskReducer.ts
│   │   ├── TaskSaga.ts
│   │   ├── TaskSelector.ts
│   │   ├── TaskService.ts
│   │   ├── TaskTypes.ts
│   │   └── components/       # Task UI components
│   ├── comments/             # Comments module
│   │   ├── CommentAction.ts
│   │   ├── CommentReducer.ts
│   │   ├── CommentSaga.ts
│   │   ├── CommentSelector.ts
│   │   ├── CommentService.ts
│   │   └── CommentTypes.ts
│   ├── redux/
│   │   ├── store.ts          # Redux store setup
│   │   ├── RootReducer.ts    # Combined reducers
│   │   └── RootSaga.ts       # Root saga watcher
│   ├── pages/
│   │   ├── LoginPage.tsx
│   │   ├── HomePage.tsx
│   │   └── ProjectBoardPage.tsx
│   ├── shared/
│   │   ├── components/       # Navbar, Sidebar
│   │   ├── defs/
│   │   └── utils/            # Utility functions
│   ├── services/             # HTTP & API services
│   ├── types/                # TypeScript definitions
│   ├── styles/
│   ├── App.tsx               # Main app component
│   ├── AppRouter.tsx         # Route configuration
│   ├── Root.tsx              # Root with Redux Provider
│   └── main.tsx              # Entry point
├── public/                   # Static assets
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## 🔧 Setup & Installation

### Prerequisites
- Node.js 16+ and npm

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm run dev
   ```

3. **Build for production**:
   ```bash
   npm run build
   ```

4. **Preview production build**:
   ```bash
   npm run preview
   ```

## 🔐 Authentication

Authentication is managed through Redux Sagas in `src/auth/`. Users can log in with role-based access control.

Login page displays available users - select and login without a password.

## 📊 Redux + Sagas Architecture

### Module Structure

Each feature (auth, projects, tasks, comments) follows this pattern:

- **\*Types.ts** - TypeScript interfaces and types
- **\*Service.ts** - API/data service calls
- **\*Action.ts** - Action creators
- **\*Reducer.ts** - State reducer with switch statements
- **\*Saga.ts** - Side effect handlers (async operations)
- **\*Selector.ts** - Memoized selectors to access state
## 🛠️ Tech Stack

- **React 18** - UI library
- **Redux** - State management
- **Redux-Saga** - Side effect management
- **Material-UI (MUI)** - Component library  
- **TypeScript** - Type safety
- **Vite** - Build tool & dev server
- **SCSS** - Styling

## 📦 Key Dependencies

```json
{
  "react": "^18.2.0",
  "redux": "^4.2.1",
  "react-redux": "^8.1.3",
  "redux-saga": "^1.2.3",
  "@mui/material": "^5.x.x",
  "@mui/icons-material": "^5.x.x",
  "typescript": "^5.0.0"
}
```

## 📝 Available Scripts

```bash
# Development with hot reload
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🚀 Future Enhancements

- [ ] Drag & drop to move tasks between columns
- [ ] Search and advanced filtering
- [ ] Real-time updates with WebSockets
- [ ] Notifications/Toast messages
- [ ] User profiles and preferences
- [ ] Task due dates and reminders
- [ ] Task history/audit log
- [ ] Export reports
- [ ] Advanced permission management
- [ ] Team collaboration features

## 📄 License

MIT
