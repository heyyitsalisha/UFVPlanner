# UFV Course Planner

Course planning app for UFV students to generate schedules and plan their degree.

## Setup

Install dependencies:
npm install

Initialize database:
npm run init-db

Run dev server:
npm run dev

Open http://localhost:3000

# Demo Accounts

Use any of these emails with password `demo123`:

- alex.chen@ufv.ca
- jordan.lee@ufv.ca
- taylor.wong@ufv.ca
- morgan.patel@ufv.ca
- casey.kim@ufv.ca

# Features

- Login system
- Semester schedule planner with conflict detection
- Multi-semester degree roadmap with drag and drop
- Prerequisite checking
- Time blocking for work schedules
- BC Transfer Guide links

# Tech

- Next.js 16 with React 19 and TypeScript
- SQLite database (better-sqlite3)
- Tailwind CSS
- @dnd-kit for drag and drop

# Structure

- /app - pages and API routes
- /lib - algorithms and database functions
- /data - database and seed data
- /scripts - database setup

# Algorithms

- Prerequisite validation with AND/OR logic
- Time conflict detection using interval sorting
- Schedule generation using backtracking
- Roadmap generation using topological sort
