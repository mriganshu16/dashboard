# Virtual Office Dashboard

A multi-tenant virtual office platform for startup ecosystems. One dashboard unifies **standups**, **Jira** (wrapper), **GitHub** (wrapper), and **Discord presence** (voice-channel “at desk”).

## Quick start

```bash
cd virtual-office
cp .env.example .env   # or use the included .env for local dev
npm install
npm run db:setup       # push schema + seed demo data
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

**Demo login:** `demo@virtualoffice.app` / `demo1234`

## Features

- **Tenancy:** Organization (office) → Startup → Members (owner / lead / member)
- **Standups:** Yesterday / today / blockers with timezone-aware submit-by window and missed/late states
- **Discord:** OAuth account link + bot voice-state presence + office floor UI
- **GitHub:** OAuth connect, repo tracking, PR/review widgets
- **Jira Cloud:** OAuth 3LO, My Work + Kanban read view, webhook cache invalidation
- **Office overview:** Startup directory, standup compliance %, integration health

## Integrations setup

Copy `.env.example` to `.env` and fill:

| Variable | Purpose |
|----------|---------|
| `DISCORD_CLIENT_ID` / `SECRET` / `BOT_TOKEN` | Discord OAuth + bot presence |
| `GITHUB_CLIENT_ID` / `SECRET` | GitHub OAuth |
| `ATLASSIAN_CLIENT_ID` / `SECRET` | Jira Cloud OAuth |
| `ENCRYPTION_KEY` | 64-char hex (32 bytes) for token encryption |
| `CRON_SECRET` | Protects `POST /api/cron/standups` |

Redirect URIs must match your `AUTH_URL` (see `.env.example`).

## Cron (standup deadlines)

```bash
curl -X POST http://localhost:3000/api/cron/standups \
  -H "Authorization: Bearer $CRON_SECRET"
```

Schedule this after the grace window closes in each startup timezone.

## Production database

Local dev uses SQLite (`file:./dev.db`). For production, use PostgreSQL:

```bash
docker compose up -d postgres
# Set DATABASE_URL=postgresql://virtualoffice:virtualoffice@localhost:5432/virtualoffice
# Change provider in prisma/schema.prisma to postgresql
```

## Project structure

```
src/
  app/              # Next.js routes (dashboard, office, auth, API)
  components/       # UI (standup, presence, settings)
  lib/
    integrations/   # GitHub, Jira, Discord OAuth + bot
    presence.ts     # Presence reads (no discord.js)
prisma/             # Schema + seed
```
