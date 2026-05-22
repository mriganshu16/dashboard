# Deploy Karzalay online — full step-by-step (with explanations)

Use this guide to put the dashboard on the internet so you can open it from any device.  
Replace **`YOUR-DOMAIN.com`** with the domain you bought (e.g. `karzalay.com` or `app.karzalay.com`).

---

## First: two different “tasks” (important)

| What you see | Where | Comes from | Needs Jira? |
|--------------|-------|------------|-------------|
| **Sprint tasks** (28 items, “Deploy app”, “Submit standup”, etc.) | `/karzalay/me` | Karzalay database (`WorkAssignment`) — founder (AI) assigned them when you **join** | **No** |
| **Jira issues** (ACME-42, your real tickets) | `/dashboard/tasks` | Jira Cloud API after you **Connect Jira** in Settings | **Yes** |

Connecting Jira does **not** replace sprint tasks. It adds your real Jira board on the office dashboard.  
You use **both**: sprint board for “what to build next”, dashboard for daily office (standup + Jira + GitHub).

---

## The 4 pieces of going online (big picture)

```mermaid
flowchart LR
  subgraph you [You]
    Browser[Browser anywhere]
    Laptop[Your Mac]
  end
  subgraph vercel [Vercel]
    App[Next.js app]
  end
  subgraph neon [Neon]
    DB[(Postgres DB)]
  end
  subgraph dns [Your domain]
    Domain[YOUR-DOMAIN.com]
  end
  Laptop -->|git push| GitHub[GitHub repo]
  GitHub -->|auto deploy| App
  Browser --> Domain
  Domain --> App
  App --> DB
```

| Piece | What it is | Why you need it |
|-------|------------|-----------------|
| **GitHub** | Stores your code | Vercel pulls code from here on every deploy |
| **Neon** | Cloud Postgres database | Vercel cannot keep SQLite; users, standups, tasks, tokens live here |
| **Vercel** | Runs the Next.js server 24/7 | Hosts the website with HTTPS |
| **Your domain** | DNS name you bought | Points `https://YOUR-DOMAIN.com` to Vercel |

**OAuth (GitHub/Jira/Discord)** is separate: developer apps must use your **live** `https://YOUR-DOMAIN.com/.../callback` URLs, not localhost.

---

## Before you start (5 minutes)

1. Have your **domain registrar** login (GoDaddy, Namecheap, Cloudflare, etc.).
2. Have **GitHub** account.
3. Sign up **Vercel** (free): https://vercel.com — “Continue with GitHub”.
4. Sign up **Neon** (free): https://neon.tech.

---

## STEP 1 — Switch database to Postgres (one-time in code)

**Why:** Production on Vercel has no permanent disk. SQLite (`file:./dev.db`) only works on your Mac. Online we use **Postgres on Neon**.

1. Open `prisma/schema.prisma` in Cursor.
2. Find:

   ```prisma
   datasource db {
     provider = "sqlite"
   ```

3. Change to:

   ```prisma
   datasource db {
     provider = "postgresql"
   ```

4. Save the file.

*(You can keep developing locally with the same Neon URL in `.env` — then local and production share one cloud DB.)*

---

## STEP 2 — Create Neon database

**Why:** All users, passwords (hashed), standups, sprint tasks, and integration tokens are stored here.

1. Go to https://console.neon.tech
2. **New Project** → name: `karzalay`
3. Copy the connection string:
   - Choose **“Pooled connection”** (good for Vercel).
   - Looks like:  
     `postgresql://neondb_owner:xxxx@ep-xxxx.us-east-2.aws.neon.tech/neondb?sslmode=require`
4. Keep this secret like a password.

---

## STEP 3 — Prepare secrets on your Mac

**Why:** The app needs secrets to encrypt OAuth tokens, sign login cookies, and protect cron jobs.

Open Terminal:

```bash
cd /Users/mriganshubora/virtual-office

# Login session signing (paste output into Vercel as AUTH_SECRET)
openssl rand -base64 32

# Token encryption — 64 hex characters (paste as ENCRYPTION_KEY)
openssl rand -hex 32

# Cron protection (any long random string → CRON_SECRET)
openssl rand -hex 16
```

Update your local `.env` for seeding (optional but helpful):

```env
DATABASE_URL="postgresql://....neon....?sslmode=require"
AUTH_URL="https://YOUR-DOMAIN.com"
NEXT_PUBLIC_APP_URL="https://YOUR-DOMAIN.com"
KARZALAY_BUILDER_EMAIL="mriganshumb@gmail.com"
```

Use **production** `AUTH_URL` even when seeding from laptop (you can change later).

---

## STEP 4 — Create tables + Karzalay data in Neon (once)

**Why:** Empty Neon project has no tables until Prisma creates them. Seed adds Karzalay HQ, founder account, and sprint tasks.

```bash
cd /Users/mriganshubora/virtual-office
export DATABASE_URL="postgresql://YOUR_NEON_URL_HERE"

npx prisma generate
npx prisma db push
KARZALAY_BUILDER_EMAIL="mriganshumb@gmail.com" npm run db:seed-karzalay
```

You should see:

```text
Karzalay HQ seeded.
  Tasks: 28 sprint items for mriganshumb@gmail.com
```

If your email is not in the DB yet, seed still assigns tasks to `builder@karzalay.io` — after you **join** on the live site, run:

```bash
KARZALAY_BUILDER_EMAIL="mriganshumb@gmail.com" npm run db:assign-tasks
```

(with the same `DATABASE_URL` exported).

---

## STEP 5 — Push code to GitHub

**Why:** Vercel deploys from GitHub, not from your Mac directly.

```bash
cd /Users/mriganshubora/virtual-office
git status
git add .
git commit -m "Prepare Karzalay for production deploy"
```

Create repo on https://github.com/new → name `virtual-office` → create **without** README if repo is empty.

```bash
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/virtual-office.git
git branch -M main
git push -u origin main
```

---

## STEP 6 — Import project on Vercel

**Why:** Vercel builds and runs the Next.js app globally.

1. https://vercel.com/dashboard → **Add New** → **Project**
2. Import `virtual-office` repo → **Import**
3. **Environment Variables** — add each row (Production + Preview + Development):

| Name | Value | Why |
|------|--------|-----|
| `DATABASE_URL` | Neon pooled URL | App talks to database |
| `AUTH_SECRET` | output of `openssl rand -base64 32` | Signs login cookies |
| `AUTH_URL` | `https://YOUR-DOMAIN.com` | Auth redirects must match site URL |
| `NEXT_PUBLIC_APP_URL` | `https://YOUR-DOMAIN.com` | Links in UI / emails |
| `ENCRYPTION_KEY` | 64 hex from `openssl rand -hex 32` | Encrypts GitHub/Jira tokens in DB |
| `CRON_SECRET` | random string | Protects standup deadline API |
| `KARZALAY_INVITE_CODE` | `KARZALAY-BUILD` | Join page invite |
| `KARZALAY_BUILDER_EMAIL` | `mriganshumb@gmail.com` | Optional; for re-seed |
| `GITHUB_CLIENT_ID` | from GitHub OAuth app | Connect GitHub |
| `GITHUB_CLIENT_SECRET` | from GitHub OAuth app | Connect GitHub |
| `GITHUB_REDIRECT_URI` | `https://YOUR-DOMAIN.com/api/integrations/github/callback` | OAuth return URL |
| `ATLASSIAN_CLIENT_ID` | from Atlassian | Connect Jira |
| `ATLASSIAN_CLIENT_SECRET` | from Atlassian | Connect Jira |
| `JIRA_REDIRECT_URI` | `https://YOUR-DOMAIN.com/api/integrations/jira/callback` | OAuth return URL |

Discord can wait.

4. Click **Deploy** — wait ~2–3 minutes.
5. First deploy may succeed at `https://virtual-office-xxx.vercel.app` — test that URL before custom domain.

---

## STEP 7 — Connect your purchased domain

**Why:** So users go to `https://YOUR-DOMAIN.com` instead of a long `vercel.app` name.

1. Vercel → your project → **Settings** → **Domains**
2. Add `YOUR-DOMAIN.com` (and `www.YOUR-DOMAIN.com` if you want).
3. Vercel shows DNS records. At your **domain registrar** (where you bought the domain):

   | Type | Name | Value (example from Vercel) |
   |------|------|-----------------------------|
   | `A` | `@` | `76.76.21.21` (Vercel’s IP — use theirs) |
   | `CNAME` | `www` | `cname.vercel-dns.com` |

4. Wait 5–60 minutes for DNS + SSL.
5. Vercel → **Deployments** → **Redeploy** (so env vars pick up final domain if you changed them).

**Critical:** `AUTH_URL` and `NEXT_PUBLIC_APP_URL` must be exactly `https://YOUR-DOMAIN.com` (no trailing slash).

---

## STEP 8 — Update OAuth apps for production URLs

**Why:** GitHub/Jira only redirect back to URLs you registered. Localhost URLs will not work on the live site.

### GitHub

1. https://github.com/settings/developers → your OAuth App
2. **Homepage URL:** `https://YOUR-DOMAIN.com`
3. **Callback URL:** `https://YOUR-DOMAIN.com/api/integrations/github/callback`
4. Save

### Jira (Atlassian)

1. https://developer.atlassian.com/console/myapps/ → your app
2. Callback: `https://YOUR-DOMAIN.com/api/integrations/jira/callback`
3. **Distribution → Enable sharing** (if you log in with an account different from app owner)
4. Save

### Vercel env (must match)

`GITHUB_REDIRECT_URI` and `JIRA_REDIRECT_URI` must be the same HTTPS URLs → **Redeploy** after changing env.

---

## STEP 9 — You join on the live site

**Why:** Creates your user with password on **production** DB and assigns sprint tasks.

1. Open `https://YOUR-DOMAIN.com/karzalay/join`
2. Name, **mriganshumb@gmail.com**, password, invite `KARZALAY-BUILD`
3. You should land on `https://YOUR-DOMAIN.com/karzalay/me` — **28 sprint tasks**
4. Open `https://YOUR-DOMAIN.com/dashboard` — submit standup
5. `https://YOUR-DOMAIN.com/dashboard/settings` — Connect GitHub, then Jira
6. `https://YOUR-DOMAIN.com/dashboard/tasks` — your **Jira** issues (after Jira connect)

---

## STEP 10 — Daily use from anywhere

| Action | URL |
|--------|-----|
| Sprint (founder assignments) | `https://YOUR-DOMAIN.com/karzalay/me` |
| Office / standup | `https://YOUR-DOMAIN.com/dashboard` |
| Jira issues in hub | `https://YOUR-DOMAIN.com/dashboard/tasks` |
| GitHub PRs | `https://YOUR-DOMAIN.com/dashboard/code` |
| Settings | `https://YOUR-DOMAIN.com/dashboard/settings` |

---

## What each env variable does (reference)

| Variable | Role |
|----------|------|
| `DATABASE_URL` | Where Prisma stores everything |
| `AUTH_SECRET` | NextAuth signs session JWT / cookies |
| `AUTH_URL` | Canonical site URL for auth redirects |
| `NEXT_PUBLIC_APP_URL` | Shown in UI and seed logs |
| `ENCRYPTION_KEY` | AES key for GitHub/Jira tokens at rest |
| `CRON_SECRET` | Bearer token for `/api/cron/standups` |
| `KARZALAY_INVITE_CODE` | Gate for `/karzalay/join` |
| `GITHUB_*` / `ATLASSIAN_*` | OAuth client credentials |
| `*_REDIRECT_URI` | Must match developer console exactly |

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| Build fails | `DATABASE_URL` set in Vercel? Schema `provider = postgresql`? |
| Login loops / fails | `AUTH_URL` = exact live domain; redeploy |
| No sprint tasks | Join on live site, or `npm run db:assign-tasks` with Neon `DATABASE_URL` |
| Jira connect error “only owner” | Enable sharing or use creator Atlassian account |
| Sprint tasks empty after join | `npm run db:assign-tasks` with production `DATABASE_URL` |
| GitHub 404 on connect | `GITHUB_CLIENT_ID` empty in Vercel env |

---

## Order checklist (print this)

- [ ] Schema → `postgresql`
- [ ] Neon project + copy `DATABASE_URL`
- [ ] `prisma db push` + `db:seed-karzalay` against Neon
- [ ] GitHub repo + push
- [ ] Vercel import + all env vars
- [ ] Deploy works on `*.vercel.app`
- [ ] Custom domain DNS + SSL
- [ ] Update `AUTH_URL` to custom domain + redeploy
- [ ] Update GitHub + Jira callback URLs
- [ ] Join on live `/karzalay/join`
- [ ] Connect integrations on live Settings
- [ ] Submit standup on live `/dashboard`

---

**Tell me your exact domain name** (e.g. `karzalay.in`) and I can fill in the URLs in this doc and in your `.env.production.example` for copy-paste.
