# Taskflow

A full-stack task management application built with Next.js, TanStack React DB, Drizzle ORM, and Neon Postgres.

## Tech Stack

- **Framework:** Next.js 16 + React 19
- **Styling:** Tailwind CSS v4 + shadcn/ui (Base UI)
- **Database:** Neon Serverless Postgres + Drizzle ORM
- **State Management:** TanStack React DB (optimistic collections with live queries)
- **UI:** Lucide icons, sonner toasts

## Features

- Create and manage projects with live task counts
- Add, toggle, and delete tasks with optimistic UI updates
- Filter tasks by status (all / active / done)
- Real-time sync indicators for pending mutations
- Toast notifications for success/failure feedback

## Getting Started

```bash
# Install dependencies
npm install

# Set up environment
cp .env.example .env.local  # Add your Neon database URL

# Push schema and seed data
npm run db:push
npm run db:seed

# Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start dev server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run db:push` | Push schema to database |
| `npm run db:seed` | Seed sample data |
| `npm run db:studio` | Open Drizzle Studio |

## Project Structure

```
├── collections/        # TanStack DB collection definitions
├── db/                 # Database schema, client, seed
├── src/
│   ├── app/
│   │   ├── api/        # Route handlers (projects, tasks)
│   │   ├── layout.tsx  # Root layout with providers
│   │   └── page.tsx    # Entry point
│   └── components/     # UI components (ProjectList, TaskList, etc.)
└── drizzle.config.ts   # Drizzle Kit config
```
