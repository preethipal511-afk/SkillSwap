# SkillSwap

A peer-to-peer skill exchange platform built with React, Vite, Node.js, and Express (with Prisma planned for the database layer).

## Project Structure

```text
SkillSwap/
├── client/            # Vite + React frontend
├── server/            # Node.js + Express backend
├── .gitignore         # Files and folders excluded from Git
├── project-brief.md   # Project purpose and planned main features
└── README.md          # Project overview and setup instructions
```

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- `npm` (included with Node.js)

## Getting Started

Run the backend and frontend in **two separate terminals**.

### 1. Start the backend (`server/`)

```bash
cd server
npm install
npm run dev
```

The API server runs at `http://localhost:5000`.

Check the health endpoint:
- `GET http://localhost:5000/api/health`

Optional: copy `.env.example` to `.env` if you want to customize `PORT` or `CLIENT_URL`.

### 2. Start the frontend (`client/`)

```bash
cd client
npm install
npm run dev
```

The frontend runs at `http://localhost:5173`. In development, Vite proxies `/api` requests to `http://localhost:5000`.

## Available Scripts

### Server (`server/`)
- `npm run dev` — Start the server with automatic restart on file changes (`node --watch`).
- `npm start` — Start the server normally.

### Client (`client/`)
- `npm run dev` — Start the Vite development server.
- `npm run build` — Build the frontend for production into `dist/`.
- `npm run preview` — Preview the production build locally.

## API Endpoints

| Method | Path          | Description                           |
| ------ | ------------- | ------------------------------------- |
| `GET`  | `/api/health` | Checks whether the API is running.    |

> **Windows PowerShell tip:** If `npm` is blocked by execution policy, run `npm.cmd` instead (for example, `npm.cmd run dev`).
