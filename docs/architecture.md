# AI Book Reader Architecture (Phase 1 Foundation)

## Monorepo Layout

- `frontend/`: React + TypeScript + MUI web application.
- `backend/`: Node.js + Express + TypeScript API.
- `docs/`: Product, architecture, and compliance planning.

## Security-by-Default Controls Implemented

1. **HTTP Hardening**: `helmet`, CSP directives, CORS, and JSON body limits.
2. **Abuse Protection**: Global rate limiting (500 requests / 15 minutes / IP).
3. **Authentication**: Email/password login with bcrypt hashing and JWT sessions.
4. **Upload Defense**:
   - format and MIME allowlist (`.epub`, `.pdf`, `.txt`, `.mobi`)
   - per-upload size caps
   - suspicious marker scan
   - SHA-256 file hashing for fingerprinting

## Domain Model (initial)

- `User`: account identity and profile data.
- `Book`: ownership, metadata, format, and content hash.
- `ReadingProgress`: per-user per-book synchronization marker.

## Planned Evolution

### Phase 2

- EPUB/PDF parser workers
- annotation/bookmark persistence
- offline PWA support and sync conflict resolution

### Phase 3

- recommendation and summarization pipelines
- multilingual TTS + user voice profile orchestration
- usage billing for advanced AI tasks

### Phase 4

- reading clubs, moderation queues, social feed
- analytics warehouse + dashboarding
- GDPR/CCPA workflow automation
