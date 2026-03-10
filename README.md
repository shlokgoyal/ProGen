# PromptForge

PromptForge is a full-stack platform for building production-ready system prompts for LLM applications.

It provides end-to-end workflows for:

- Prompt generation with a structured 7-section framework
- Prompt optimization for deterministic behavior
- Prompt testing in a model playground
- Prompt scoring for quality and risk signals
- Prompt template management
- Prompt export to multiple production formats

## Architecture

```text
ProGen/
	backend/         Express + TypeScript + Prisma + PostgreSQL
	frontend/        Next.js + React + Tailwind + TypeScript
	shared/types/    Shared TypeScript contracts
```

## Tech Stack

- Frontend: Next.js 16, React 19, Tailwind CSS 4, TypeScript
- Backend: Node.js, Express 5, TypeScript
- ORM: Prisma
- Database: PostgreSQL
- AI: OpenAI (wired), local deterministic provider (fallback/test)

## Core Features Implemented

- Prompt Builder: role, task, constraints, output format, examples, edge cases
- Prompt Optimizer: upgrades prompt quality with deterministic structure guidance
- Prompt Playground: compare prompt execution across providers/models
- Prompt Scoring: clarity, determinism, structure, hallucination risk, instruction hierarchy
- Prompt Templates: seed and manage default templates by category
- Saved Prompts: list prompt versions, score prompts, export artifacts
- Export Engine: Markdown, JSON, YAML, Python, TypeScript

## Prompt Engineering Framework

Generated/compiled prompts follow this exact section order:

1. Role Definition
2. Capability Boundaries
3. Task Instructions
4. Processing Rules
5. Output Format
6. Constraints
7. Edge Cases

## Prerequisites

- Node.js 20+
- npm 10+
- PostgreSQL 14+

## Environment Setup

Create `backend/.env` using `backend/.env.example`.

Required values:

```env
PORT=8080
NODE_ENV=development
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/promptforge?schema=public"
CORS_ORIGIN="http://localhost:3000"
REQUESTS_PER_MINUTE=120
OPENAI_DEFAULT_MODEL="gpt-4.1-mini"
ANTHROPIC_DEFAULT_MODEL="claude-3-5-sonnet-latest"
OPENAI_API_KEY=""
ANTHROPIC_API_KEY=""
```

Notes:

- `DATABASE_URL` is required for all data-backed features.
- `OPENAI_API_KEY` is required only when using OpenAI in playground runs.
- Anthropic key is optional in the current runtime.

## Installation

From repository root:

```powershell
npm install
npm install --prefix backend
npm install --prefix frontend
npm install --prefix shared/types
```

## Database Setup

From `backend/`:

```powershell
npm run prisma:generate
npx prisma db push
```

If `db push` fails, verify:

- PostgreSQL is running
- `DATABASE_URL` credentials are correct
- Database exists and is reachable

## Run the Project

From repository root:

```powershell
npm run dev
```

Expected endpoints:

- Frontend: `http://localhost:3000`
- Backend: `http://localhost:8080/api`

If port 3000 is in use, Next.js may start on 3001 automatically.

## Build

From repository root:

```powershell
npm run build
```

This builds:

- `shared/types`
- `backend`
- `frontend`

## API Overview

Base URL: `http://localhost:8080/api`

Headers used by API middleware:

- `x-workspace-id` (required)
- `x-workspace-role` (optional, defaults to `EDITOR`)

Main routes:

- `GET /health`
- `POST /prompts/compile`
- `POST /prompts`
- `GET /prompts`
- `GET /prompts/:promptId`
- `POST /prompts/:promptId/optimize`
- `POST /prompts/score`
- `GET /templates`
- `POST /templates/seed`
- `POST /playground/compare`
- `POST /exports`

## Frontend Pages

- `/` Dashboard
- `/prompt-builder`
- `/prompt-optimizer`
- `/prompt-playground`
- `/prompt-templates`
- `/saved-prompts`

## Security and Runtime Controls

- CORS origin control via `CORS_ORIGIN`
- In-memory request rate limiting via `REQUESTS_PER_MINUTE`
- Workspace context validation middleware
- Role guard middleware for route-level access checks
- Global error handling with consistent error payloads

## CI

GitHub Actions workflow at `.github/workflows/ci.yml` runs:

- dependency install
- Prisma client generation
- monorepo build

## Troubleshooting

### Next.js lock error

If you see `Unable to acquire lock` under `frontend/.next/dev/lock`, stop old dev processes and restart.

### Port conflicts

Use these to inspect and free ports on Windows:

```powershell
netstat -ano | findstr ":3000 :3001 :8080"
Get-Process node | Stop-Process -Force
```

### API key hygiene

Never commit real API keys. If a key is exposed, revoke and rotate it immediately.

## License

This project is currently unlicensed. Add a `LICENSE` file before external distribution.