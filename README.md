# AI Book Reader

A secure-by-default full-stack starter for the AI Book Reader platform requested in the product specification.

## What this repository now includes

- **Backend API** (`backend/`)
  - TypeScript + Express service
  - Authentication (`/api/auth/register`, `/api/auth/login`)
  - Secure upload endpoint (`/api/books/upload`) for EPUB/PDF/TXT/MOBI
  - Reading progress endpoint (`/api/books/progress`)
  - Security middleware: Helmet+CSP, CORS, rate limiting, payload limits
  - File safety checks: extension/MIME allowlist + suspicious pattern scan + SHA-256 fingerprinting

- **Frontend app** (`frontend/`)
  - React + TypeScript + MUI foundation
  - Dashboard shell with upload panel and roadmap status
  - Redux Toolkit store scaffolding for session state

- **Architecture docs** (`docs/architecture.md`)
  - Current phase coverage and planned phase evolution

## Quick start

### Local with Node.js

```bash
npm install
npm run dev:backend
npm run dev:frontend
```

- Backend: `http://localhost:4000`
- Frontend: `http://localhost:5173`

### Local with Docker

```bash
docker compose up --build
```

## Phase Coverage

This commit implements the **Phase 1 foundation** from your roadmap:

- authentication and profile base
- upload and library API base
- reader progress persistence base
- security-first API hardening
- frontend shell for future phase expansion

## Next implementation priorities

1. Replace in-memory maps with PostgreSQL + Redis.
2. Add virus scanning queue and asynchronous metadata extraction.
3. Implement real drag-and-drop upload UI + auth flows.
4. Add Project Gutenberg and Open Library connectors.
5. Add tests for API routes and auth/session handling.
