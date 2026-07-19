# Meridian — React Enterprise Admin Dashboard

An enterprise-grade admin console built with React 18, Vite, React Router, Tailwind CSS,
and Recharts. Covers authentication, a metrics overview, and full user management
(search, filter, paginate, suspend/reactivate, delete) against a simulated backend.

## Demo credentials

```
email:    admin@meridianco.com
password: demo1234
```

## Tech stack

| Layer     | Choice                          | Why |
|-----------|----------------------------------|-----|
| Build     | Vite                              | Fast HMR, minimal config |
| UI        | React 18 (hooks, function components) | Standard |
| Routing   | React Router v6                   | `ProtectedRoute` wrapper for auth-gated pages |
| Styling   | Tailwind CSS with `dark:` variant  | Utility-first, first-class dark mode support |
| Charts    | Recharts                          | Composable, good defaults, small enough for this use case |
| Auth      | Context + mock API (`localStorage` session) | No real backend, but the same shape a JWT-based auth flow would use |
| Data      | Mock API module over local JSON/JS  | Simulated latency + occasional failure so error states are real |

## Getting started

```bash
npm install
npm run dev
```

Visit `http://localhost:5174` and sign in with the demo credentials above.

```bash
npm run build
npm run preview
npm run lint
```

## Project structure

```
src/
├── api/               # Mock API: auth, users CRUD, dashboard metrics
├── components/
│   ├── layout/          # Sidebar, Topbar, DashboardLayout, ProtectedRoute
│   ├── dashboard/        # StatCard, RevenueChart, PlanDistributionChart, ActivityFeed
│   └── ui/                # Button, Card, Badge, Modal, loading/empty/error states
├── context/              # AuthContext, ThemeContext
├── data/                  # Mock users + metrics
├── hooks/                  # useFetch, usePagination, useDebouncedValue
├── pages/                   # Login, Dashboard, Users, UserDetail, Settings, NotFound
├── App.jsx                   # Route definitions
└── main.jsx                   # Providers + entry point
```

## Features

- **Authentication** — mock login against a fixed credential pair, session persisted to
  `localStorage`, route guarding via `ProtectedRoute`, session rehydration on reload.
- **Dashboard overview** — four KPI cards, an MRR trend area chart, a plan-distribution
  bar chart, and a recent-activity feed, all from one `fetchDashboardMetrics` call.
- **User management** — debounced search, role/status filters, client-side pagination,
  suspend/reactivate toggle, delete with confirmation modal — all optimistic-safe (the UI
  re-fetches after each mutation rather than assuming success).
- **User detail** — deep-linkable per-user page (`/users/:id`).
- **Dark mode** — toggled from the topbar, persisted to `localStorage`, driven by
  Tailwind's `class` strategy rather than `prefers-color-scheme` so the user's choice
  sticks.
- **Loading / empty / error states** — shared `Spinner`, `TableSkeleton`, `EmptyState`,
  and `ErrorState` components used consistently across every data view.
- **Responsive layout** — collapsible sidebar on mobile/tablet (overlay + hamburger),
  static sidebar on desktop.

## Architecture notes

- **`useFetch`** mirrors the shape of `useAsync` from the e-commerce project but lives in
  its own hooks folder — the two demo apps are intentionally not sharing a package, since
  in a real multi-app setup this logic would move into a shared internal library instead
  of being copy-pasted forever.
- **Mutations refetch rather than mutate local state directly** (`handleStatusToggle`,
  `handleConfirmDelete`) — slightly more network chatter, but it keeps the displayed list
  guaranteed-consistent with what the "server" actually has, which matters more once a
  real API is behind this.
- **Why Context instead of Redux/Zustand**: two independent, low-frequency-update slices
  of global state (auth session, theme). Neither needs selectors, middleware, or
  time-travel debugging — Context is the right-sized tool here.

## Screenshots

Screenshots live in `/screenshots`. Regenerate them after `npm run dev` by capturing:
`login.png`, `dashboard-light.png`, `dashboard-dark.png`, `users-table.png`,
`user-detail.png`.

## Known limitations (by design, for a demo)

- Auth is a single hardcoded demo account, not multi-user.
- Mutations happen against an in-memory array (`src/api/mockApi.js`) that resets on
  page reload.
- No automated test suite included, to keep the deliverable focused; the cart-equivalent
  logic here worth testing first would be `usePagination`, `useFetch`'s race-condition
  guard, and the user status/delete mutation flow.
