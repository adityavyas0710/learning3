# Middleware + React State Management

A comprehensive React state management system with middleware architecture featuring validation, error handling, CORS, and RBAC.

## Features

- **Custom Store with Middleware Chain**
  - Error handling middleware
  - Validation middleware
  - RBAC (Role-Based Access Control)
  - CORS middleware
  - Async action support
  - Logger middleware

- **Role-Based Access Control**
  - Admin: Full access to all actions
  - Editor: Can add/remove todos and use counter
  - Viewer: Can only use counter

- **Validation & Error Handling**
  - Input validation with inline error messages
  - Global error display
  - Try-catch error boundaries

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

## Usage

1. Switch between roles (admin/editor/viewer) to test permissions
2. Try adding todos as different roles
3. Check console for middleware logs
4. Test validation by entering invalid data

## Project Structure

```
src/
├── components/
│   ├── ErrorBoundary.jsx
│   └── RoleSelector.jsx
├── middlewares/
│   ├── asyncMiddleware.js
│   ├── corsMiddleware.js
│   ├── errorMiddleware.js
│   ├── loggerMiddleware.js
│   ├── rbacMiddleware.js
│   ├── validationMiddleware.js
│   └── index.js
├── App.jsx
├── main.jsx
├── reducer.js
├── store.js
└── StoreContext.jsx
```
