# Daily Routine

A small full-stack app to build daily habits.
Add the routines you want to keep, check them off each day, and watch your streak grow.

## Features

- Add and delete routines
- Check or uncheck a routine for today
- Today's progress (for example `2 / 3 done`)
- 🔥 Streak: how many days in a row a routine was done
  (if today is not checked yet, the streak still counts up to yesterday)
- Data is saved in PostgreSQL, so it stays after a refresh

## Tech Stack

| Part     | Technology                       |
| -------- | -------------------------------- |
| Frontend | React, TypeScript, Vite          |
| Backend  | Node.js, Express                 |
| Database | PostgreSQL (`pg` library)        |

## Project Structure

```text
routine-tracker/
├─ server/              Express API
│  ├─ index.js          API routes
│  ├─ db.js             PostgreSQL connection
│  ├─ streak.js         Streak calculation
│  ├─ schema.sql        Database tables
│  └─ .env.example      Settings template
└─ client/              React app
   └─ src/
      ├─ App.tsx        State and event handlers
      ├─ api.ts         fetch calls to the API
      ├─ types.ts       Routine type
      └─ components/    RoutineForm, RoutineItem
```

## Getting Started

You need **Node.js** and **PostgreSQL** installed.

### 1. Create the database

```bash
psql -U postgres -c "CREATE DATABASE routine_tracker"
psql -U postgres -d routine_tracker -f server/schema.sql
```

### 2. Start the server

```bash
cd server
npm install
cp .env.example .env   # then put your PostgreSQL password in .env
npm run dev
```

The API runs on http://localhost:3000

### 3. Start the client (in another terminal)

```bash
cd client
npm install
npm run dev
```

Open http://localhost:5173

## API

| Method | URL                                   | Description                         |
| ------ | ------------------------------------- | ----------------------------------- |
| GET    | `/api/routines?date=YYYY-MM-DD`       | All routines with `doneToday` and `streak` |
| POST   | `/api/routines`                       | Add a routine `{ "name": "Stretch" }` |
| DELETE | `/api/routines/:id`                   | Delete a routine (and its check-ins) |
| POST   | `/api/routines/:id/checkins`          | Check a day `{ "date": "YYYY-MM-DD" }` |
| DELETE | `/api/routines/:id/checkins/:date`    | Uncheck a day                       |

## Database

- `routines` — `id`, `name`, `created_at`
- `checkins` — `id`, `routine_id` (foreign key, `ON DELETE CASCADE`), `check_date`
  - `UNIQUE (routine_id, check_date)` so a routine can be checked only once per day
