# Local Development Guide

## Prerequisites

- Node.js ≥ 20
- Docker & Docker Compose
- npm ≥ 10

---

## Option A — Docker Compose (Recommended)

```bash
git clone https://github.com/your-org/transly.git
cd transly
cp .env.example .env
# Edit .env — at minimum set POSTGRES_PASSWORD and REDIS_PASSWORD

docker-compose -f docker-compose.yml -f docker-compose.dev.yml up --build
```

Services:
| Service | URL |
|---|---|
| Frontend | http://localhost:3000 |
| Backend | http://localhost:3001 |
| Swagger | http://localhost:3001/api |
| PostgreSQL | localhost:5432 |
| Redis | localhost:6379 |

---

## Option B — Native (no Docker)

### 1. Install PostgreSQL 16 and Redis 7 locally, then:

```bash
createdb transly
```

### 2. Backend

```bash
cd apps/backend
npm install
cp ../../.env.example .env  # adjust DATABASE_URL etc.
npm run migration:run
npm run seed
npm run start:dev
```

### 3. Frontend

```bash
cd apps/frontend
npm install
cp ../../.env.example .env.local
npm run dev
```

---

## Useful Commands

```bash
# Run all tests
npm test --workspaces

# Lint all
npm run lint --workspaces

# Typecheck all
npm run typecheck --workspaces

# Format code
npm run format

# Generate migration
cd apps/backend && npm run migration:generate -- src/database/migrations/MyMigration

# Open Prisma Studio (if using Prisma)
cd apps/backend && npx prisma studio
```

---

## Environment Variables

See [`.env.example`](../.env.example) for all variables and descriptions.

Minimum required for local dev:
```
POSTGRES_PASSWORD=devpassword
REDIS_PASSWORD=devpassword
JWT_SECRET=any-long-random-string
JWT_REFRESH_SECRET=another-long-random-string
STRIPE_SECRET_KEY=sk_test_...   # from Stripe dashboard test mode
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
```

---

## Debugging

Backend runs with Node.js inspector on port `9229` in Docker dev mode.

Attach VS Code debugger with this `launch.json`:
```json
{
  "type": "node",
  "request": "attach",
  "name": "Attach to Backend (Docker)",
  "port": 9229,
  "restart": true
}
```
