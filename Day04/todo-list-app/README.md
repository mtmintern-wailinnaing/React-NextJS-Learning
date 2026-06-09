# Todo List App | Advanced React Architecture & State Management

[![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=react-router&logoColor=white)](https://reactrouter.com/)

An ecosystem engineered to practice scalable React application architecture. This project serves as a comprehensive milestone in transitioning from basic React features to robust production patterns, including global state management, type-safe validation, client-side route guarding, and multitenant data isolation.

---

## 🚀 Key Learning Modules & Implementations

### 1. Advanced State Management & Modularity
- **Context API Optimization:** Engineered isolated global stores (`AuthContext` and `TodoContext`) to achieve clean data flow without the performance penalties of excessive top-level re-renders.
- **Custom Hooks Aggregation:** Built `useAuth()` and `useTodo()` hooks to decouple presentation components from business logic, practicing the separation of concerns.

### 2. Client-Side Authentication Flows
- **Conditional Route Guarding:** Developed two-tier route shields:
  - `ProtectedRoute`: Rejects unauthenticated visits to the dashboard, auto-redirecting to login.
  - `GuestRoute`: Rejects authenticated users from backtracking to access `/login` or `/register`.
- **Navigation Stack Overrides:** Utilized `{ replace: true }` paradigms within `useNavigate` to securely overwrite the browser's history tree upon critical auth events.

### 3. High-Performance Forms & Validation
- **Uncontrolled Inputs with RHF:** Utilized `React Hook Form` to manage input fields, drastically minimizing re-renders during active user typing.
- **Zod Schema Enforcement:** Wired up runtime object validations using Zod. Leveraged advanced operations like `.trim()` for data cleaning and `.refine()` to evaluate cross-field constraints (e.g., matching password confirmations).

### 4. Multitenancy Local Data Layer
- **Relational Data Mapping:** Structured the `allTodos` array model with a relational `userId` binder.
- **Dynamic Dataset Trimming:** Applied filter abstractions right above the return stream to dynamically render isolated, client-side workspaces specific to the active authenticated session.

---

## 🛠️ Tech Stack & Ecosystem

- **Engine:** React 19 (Vite SPA bundler)
- **Styling:** Tailwind CSS (Utility-first configuration)
- **Routing:** React Router DOM v6 (`createBrowserRouter` / Data Router pattern)
- **Forms:** React Hook Form
- **Validation Resolver:** Zod Schema Validation (`@hookform/resolvers`)
- **Storage:** Web Storage API (`localStorage`)

---

## 📂 Structural Overview

```text
src/
├── components/       # Component architecture units
│   ├── GuestRoute.jsx      # Guard blocking authenticated users
│   ├── ProtectedRoute.jsx  # Guard blocking unauthenticated guests
│   └── TodoInput.jsx       # Isolated form capturing todo entries
├── context/          # Decoupled global states
│   ├── AuthContext.jsx     # Handles credentials & session matrices
│   └── TodoContext.jsx     # Handles CRUD mutation pipelines
├── hooks/            # Custom hooks abstracting consumer layers
│   ├── useAuth.js
│   └── useTodo.js
├── pages/            # High-level router view layouts
│   ├── Home.jsx
│   ├── Login.jsx
│   ├── Register.jsx
│   └── TodoDashboard.jsx
├── App.jsx           # Master router layout configuration tree
└── main.jsx          # Application entry mounting point