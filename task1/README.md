# Task Reminder System

A production-ready backend system built with **NodeJs + TypeScript**
This project demonstrates a standard folder structure, Sequelize migrations/seeders, logging, Swagger API documentation, and real‑time reminders via Socket.IO.

## Project Structure

📁 folder
📂 open folder
📄 file
📜 code/script
📋 log
⚙️ setting/config

code for folder structure tree
```bash
tree
```

Output for folder structure tree with src files
```txt 
task1:.
├───📄 .gitignore
├───📄 README.md
├───📄 package.json
├───📄 package-lock.json
├───📄 tsconfig.json
├───📋 logs
├───📁 node_modules
├───📁 scripts
└───📂 src
    ├───📜 index.js
    ├───📂 config
    ├───📂 controllers
    ├───📂 docs
    ├───📂 middleware
    ├───📂 migrations
    ├───📂 models
    ├───📂 routes
    ├───📂 seeders
    ├───📂 services
    ├───📂 sockets
    └───📂 utils
```

## Setup Guide

### 1. Clone Repository
```bash
git clone https://github.com/jenish0185/TaskReminderSystem.git
cd TaskReminderSystem
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment
Create a `.env` file in the project root:
```txt
DATABASE_URL=postgres://username:password@localhost:5432/db
JWT_SECRET=your_super_secret_key_here
```

### 4. Database Setup
```bash
npx sequelize-cli db:migrate
npx sequelize-cli db:seed:all
```

### 5. Run Project
```bash
npm run dev
```

### 6. Authenticate in Swagger UI
1. Go to `http://localhost:3000/api-docs`
2. Use `POST /auth/login` with:
```json
{
  "email": "admin@example.com",
  "password": "password123"
}
```
3. Copy the token from the response
4. Click the **Authorize 🔓** button at the top right
5. Enter `Bearer your_token_here` in the Value field
6. Click **Authorize** then **Close**
7. All task endpoints will now work

### 7. Test Socket Reminders (optional)
Open a second terminal and run:
```bash
node scripts/testSocket.mjs
```
Then add a task via Swagger with a `duedate` within the next 30 minutes — the reminder will appear in this terminal within 1 minute.

## Development Notes
    -Database connection handled via 'src/config/database.ts'
    -CLI migration configured via 'src/config/config.js'
    -First migration ('create-tasks') creates 'tasks' table
    -SequelizeMeta table tracks applied migrations
    -Swagger docs available at '/api-docs'

## API Documentation

Swagger UI available at `http://localhost:3000/api-docs`

> Must run `npm run dev` first as swagger-jsdoc scans compiled `dist/routes/*.js` files.

## Authentication

All `/tasks` routes are protected with JWT. To access them:
1. `POST /auth/register` — create a new user
2. `POST /auth/login` — get a JWT token
3. Click **Authorize** in Swagger UI and enter `Bearer your_token`
4. All task endpoints will now work

## Development Notes

- Runtime DB connection → `src/config/database.ts`
- CLI migrations config → `src/config/config.js`
- First migration `create-tasks` creates the `tasks` table
- `SequelizeMeta` tracks applied migrations
- `"type": "module"` in `package.json` enforces ESM — use `.js` extensions in imports
- Migrations and seeders use `.cjs` extension due to `"type": "module"` in `package.json`
- Socket.IO server initialized in `src/sockets/taskSocket.ts`
- Cron scheduler runs every minute checking for tasks due in the next 30 minutes
- Scheduler emits `task-reminder` event via Socket.IO to all connected clients
- Auth uses Passport.js JWT strategy — token expires in 1 day
- Logs written to `logs/combined.log` and `logs/error.log` via Winston
- ESLint + Prettier configured for code style — run `npm run lint` and `npm run format`
- Husky runs lint-staged automatically on every `git commit`

## Common Issues

- **Swagger shows no endpoints** — compile first with `npm run dev`, check `apis: ["./dist/routes/*.js"]`
- **`DATABASE_URL` undefined** — check `.env` exists and `dotenv.config()` is called
- **`require is not defined`** — use `import/export` or rename file to `.cjs`
- **`__dirname is not defined`** — use `fileURLToPath(import.meta.url)` workaround
- **`module is not defined` in migrations/seeders** — rename files to `.cjs` instead of `.js`
- **Socket client not receiving reminders** — ensure task `duedate` is within 30 minutes from now in UTC and status is `pending`
- **401 Unauthorized on task routes** — login first via `POST /auth/login`, then use the JWT token in Swagger Authorize