# Deploy Karzalay dashboard to your domain

**→ For the full tutorial with explanations, read [`DEPLOY_ONLINE_STEP_BY_STEP.md`](./DEPLOY_ONLINE_STEP_BY_STEP.md).**

This guide gets the **full virtual office dashboard** live on the domain you purchased — not localhost. Karzalay HQ is the company; you join as the **employee**; `founder@karzalay.io` is the **AI founder** account.

Replace `YOUR-DOMAIN.com` everywhere with your real domain (e.g. `app.karzalay.com`).

### Sprint tasks vs Jira

- **`/karzalay/me`** — 28 founder-assigned **build sprint** tasks (in our database). **Stay after join. Jira not required.**
- **`/dashboard/tasks`** — Your real **Jira issues** — only after **Connect Jira** in Settings.

---

## What you need

| Service | Purpose | Free tier |
|---------|---------|-----------|
| **GitHub** | Host code | Yes |
| **Vercel** | Run Next.js app | Hobby |
| **Neon** | Postgres database | Yes |
| **Your domain** | DNS → Vercel | (you bought this) |

---

## Part 1 — Database (Neon)

1. Go to https://neon.tech → create project.
2. Copy the **connection string** (pooled URL recommended for serverless).
3. It looks like:  
   `postgresql://user:pass@ep-xxx.region.aws.neon.tech/neondb?sslmode=require`

---

## Part 2 — Push code to GitHub

```bash
cd /Users/mriganshubora/virtual-office
git init   # if not already
git add .
git commit -m "Karzalay virtual office"
git remote add origin https://github.com/YOUR_USER/virtual-office.git
git push -u origin main
```

---

## Part 3 — Deploy on Vercel

1. https://vercel.com → **Add New Project** → import your GitHub repo.
2. Framework: **Next.js** (auto-detected).
3. **Environment variables** — add all of these:

| Variable | Value |
|----------|--------|
| `DATABASE_URL` | Neon connection string |
| `AUTH_SECRET` | Run `openssl rand -base64 32` — new value for prod |
| `AUTH_URL` | `https://YOUR-DOMAIN.com` |
| `NEXT_PUBLIC_APP_URL` | `https://YOUR-DOMAIN.com` |
| `ENCRYPTION_KEY` | 64 hex chars (32 bytes) — new for prod |
| `CRON_SECRET` | Random string |
| `KARZALAY_INVITE_CODE` | `KARZALAY-BUILD` (or your private code) |
| `GITHUB_CLIENT_ID` | From GitHub OAuth app |
| `GITHUB_CLIENT_SECRET` | From GitHub OAuth app |
| `GITHUB_REDIRECT_URI` | `https://YOUR-DOMAIN.com/api/integrations/github/callback` |
| `ATLASSIAN_CLIENT_ID` | From Atlassian developer console |
| `ATLASSIAN_CLIENT_SECRET` | From Atlassian |
| `JIRA_REDIRECT_URI` | `https://YOUR-DOMAIN.com/api/integrations/jira/callback` |
| `DISCORD_CLIENT_ID` | Optional Day 4 |
| `DISCORD_CLIENT_SECRET` | Optional |
| `DISCORD_BOT_TOKEN` | Optional |
| `DISCORD_REDIRECT_URI` | `https://YOUR-DOMAIN.com/api/integrations/discord/callback` |
| `KARZALAY_BUILDER_EMAIL` | **Your real email** (tasks assign to you on seed) |

4. Click **Deploy**.

---

## Part 4 — Custom domain

1. Vercel project → **Settings** → **Domains**.
2. Add `YOUR-DOMAIN.com` (and `www` if you want).
3. At your domain registrar, add the DNS records Vercel shows (usually `A` + `CNAME`).
4. Wait for SSL (few minutes).
5. Update `AUTH_URL` and `NEXT_PUBLIC_APP_URL` to `https://YOUR-DOMAIN.com` if you used a vercel.app URL first → **Redeploy**.

---

## Part 5 — Initialize production database (once)

From your laptop (with Neon `DATABASE_URL` in shell):

```bash
cd /Users/mriganshubora/virtual-office
export DATABASE_URL="postgresql://..."   # Neon URL
npx prisma db push
KARZALAY_BUILDER_EMAIL="you@yourmail.com" npm run db:seed-karzalay
```

This creates Karzalay HQ, founder account, and **assigns all sprint tasks to your email**.

**Founder login (AI):** `founder@karzalay.io` / `karzalay123` → `/karzalay/hq`  
**You:** join at `https://YOUR-DOMAIN.com/karzalay/join` with invite code.

---

## Part 6 — OAuth callbacks (production)

Update each developer console to use **https://YOUR-DOMAIN.com** (not localhost):

| Provider | Callback URL |
|----------|----------------|
| GitHub | `https://YOUR-DOMAIN.com/api/integrations/github/callback` |
| Jira | `https://YOUR-DOMAIN.com/api/integrations/jira/callback` |
| Discord | `https://YOUR-DOMAIN.com/api/integrations/discord/callback` |

Jira: enable **Distribution → Enable sharing** if you connect with a non-owner Atlassian account.

---

## Part 7 — Your daily workflow (employee at Karzalay HQ)

| Every day | URL |
|-----------|-----|
| Morning standup | `https://YOUR-DOMAIN.com/dashboard` or `/dashboard/standups` |
| Sprint tasks from founder | `https://YOUR-DOMAIN.com/karzalay/me` |
| Integrations | `https://YOUR-DOMAIN.com/dashboard/settings` |
| Founder view (optional) | `https://YOUR-DOMAIN.com/karzalay/hq` |

Work tasks in order on `/karzalay/me` — they describe building and improving this dashboard until the product is finished.

---

## Part 8 — Standup cron (optional)

Vercel → Project → Settings → Cron Jobs, or use cron-job.org:

```
POST https://YOUR-DOMAIN.com/api/cron/standups
Authorization: Bearer YOUR_CRON_SECRET
```

Schedule after your standup deadline (e.g. 11:00 Asia/Kolkata).

---

## Local dev with Postgres (optional)

```bash
docker compose up -d postgres
# .env:
# DATABASE_URL="postgresql://virtualoffice:virtualoffice@localhost:5432/virtualoffice"
npm run db:setup-karzalay
npm run dev
```

---

## Troubleshooting

| Issue | Fix |
|-------|-----|
| Build fails on Prisma | Ensure `DATABASE_URL` is set in Vercel |
| Login redirects wrong | `AUTH_URL` must match domain exactly |
| Jira “only owner” | Same Atlassian account as app creator, or enable sharing |
| No tasks on /karzalay/me | Re-run seed with `KARZALAY_BUILDER_EMAIL=your@email.com` after join |

---

## Checklist

- [ ] Neon DB + `prisma db push`
- [ ] Vercel deploy + env vars
- [ ] Custom domain + SSL
- [ ] Seed with your email
- [ ] Join `/karzalay/join` on live site
- [ ] Connect GitHub, Jira, Discord on live settings
- [ ] Submit first standup on live dashboard
