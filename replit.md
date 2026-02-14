# BlueCollarCam - Project Documentation

## Overview

BlueCollarCam is a landing page and lead capture application for a blue-collar business management platform (targeting plumbing, electrical, HVAC, and construction contractors). The current implementation is a marketing/pre-launch site that collects early access leads (name, email, industry) and stores them in a PostgreSQL database. There is a simple admin page at `/getaccess` for viewing collected leads, protected by session storage-based authentication.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight client-side router)
- **State Management**: TanStack React Query for server state
- **UI Components**: shadcn/ui (new-york style) built on Radix UI primitives
- **Styling**: Tailwind CSS v4 with CSS variables for theming. Dark navy blue theme with custom fonts (Oswald for display, Roboto for body)
- **Forms**: React Hook Form with Zod validation via `@hookform/resolvers`
- **Animations**: Framer Motion
- **Build Tool**: Vite with path aliases (`@/` → `client/src/`, `@shared/` → `shared/`)

### Backend
- **Runtime**: Node.js with TypeScript (tsx for dev, esbuild for production)
- **Framework**: Express 5
- **API Pattern**: RESTful JSON API under `/api/` prefix
- **Current Endpoints**:
  - `POST /api/leads` — Create a new lead
  - `GET /api/leads` — List all leads (ordered by newest first)

### Data Layer
- **Database**: PostgreSQL (required via `DATABASE_URL` environment variable)
- **ORM**: Drizzle ORM with `drizzle-zod` for schema-to-validation integration
- **Schema Location**: `shared/schema.ts` — shared between client and server
- **Migrations**: Drizzle Kit with `drizzle-kit push` for schema sync
- **Current Tables**:
  - `leads`: id (serial), name (text), email (text), industry (text), other_industry (text, nullable), created_at (timestamp)

### Project Structure
```
client/          — Frontend React application
  src/
    pages/       — Route-level page components
    components/  — UI components (mostly shadcn/ui)
    hooks/       — Custom React hooks
    lib/         — Utilities (query client, cn helper)
server/          — Backend Express application
  index.ts       — Server entry point
  routes.ts      — API route definitions
  storage.ts     — Database access layer (IStorage interface)
  db.ts          — Database connection setup
  vite.ts        — Vite dev server middleware
  static.ts      — Production static file serving
shared/          — Code shared between client and server
  schema.ts      — Drizzle schema + Zod validation schemas
script/          — Build scripts
migrations/      — Drizzle migration files
```

### Key Design Decisions

1. **Shared Schema**: The `shared/` directory contains Drizzle table definitions and Zod schemas used by both frontend (form validation) and backend (request validation). This ensures type safety across the full stack.

2. **Storage Interface Pattern**: `server/storage.ts` defines an `IStorage` interface with a `DatabaseStorage` implementation. This abstraction allows swapping storage backends if needed.

3. **Dev/Prod Server Strategy**: In development, Vite runs as middleware inside Express (via `server/vite.ts`). In production, the client is pre-built to `dist/public` and served as static files (via `server/static.ts`).

4. **Build Process**: `script/build.ts` builds the client with Vite and the server with esbuild. Server dependencies are selectively bundled (allowlisted) to reduce cold start times.

5. **SPA Routing**: All unmatched routes fall through to `index.html` for client-side routing support.

## External Dependencies

- **PostgreSQL**: Primary database, connected via `DATABASE_URL` environment variable using `pg` (node-postgres) connection pool
- **Google Fonts**: Oswald and Roboto loaded via Google Fonts CDN
- **Replit Plugins**: Optional Vite plugins for dev banner and cartographer (only in development on Replit)
- **No external auth service**: Admin access uses simple `sessionStorage`-based flag (not production-grade auth)