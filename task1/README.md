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
``` bash
git clone https://github.com/jenish0185/TaskReminderSystem.git
cd TaskRemainderSystem
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment 
```txt
DATABASE_URL =postgres://username:password@localhost:5432/db
```

Database Setup
```bash
npx sequelizer-cli db:migrate
npx sequelizer-cli db:seed:all
```

Run Project
```bash
npm rund dev
```

## Development Notes
    -Databse connection handled via 'src/config/databse.ts'
    -CLI migration configured via 'src/config/config.js'
    -First migration ('create-tasks') creates 'tasks' table
    - SequlizeMeta table tracks applied migrations
    -Swagger docs available at '/api-docs'.


## API Documentation

Swagger UI available at `http://localhost:3000/api-docs`

> Must run `npm run dev` first as swagger-jsdoc scans compiled `dist/routes/*.js` files.

## Development Notes

- Runtime DB connection → `src/config/database.ts`
- CLI migrations config → `src/config/config.js`
- First migration `create-tasks` creates the `tasks` table
- `SequelizeMeta` tracks applied migrations
- `"type": "module"` in `package.json` enforces ESM — use `.js` extensions in imports

## Common Issues

- **Swagger shows no endpoints** — compile first with `npm run dev`, check `apis: ["./dist/routes/*.js"]`
- **`DATABASE_URL` undefined** — check `.env` exists and `dotenv.config()` is called
- **`require is not defined`** — use `import/export` or rename file to `.cjs`
- **`__dirname is not defined`** — use `fileURLToPath(import.meta.url)` workaround