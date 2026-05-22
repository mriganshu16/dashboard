# Karzalay — YOUR sprint (you were hired to build this)

You are the **first person** to experience Karzalay HQ: real DB, real GitHub (your account), real Jira, real Discord. The founder (AI/product) assigned you **16 tasks over 4 days** in the app.

---

## Step 0 — Run locally (15 min)

```bash
cd /Users/mriganshubora/virtual-office
cp .env.example .env
npm install
npx prisma db push
npm run db:seed-karzalay
npm run dev
```

Open http://localhost:3000/karzalay

---

## Step 1 — Join as YOU (not the demo builder)

**Option A — Your real email (recommended)**

1. Go to http://localhost:3000/karzalay/join  
2. Name, **your real email**, password  
3. Invite code: `KARZALAY-BUILD` (or value in `.env` `KARZALAY_INVITE_CODE`)  
4. You land on **/karzalay/me** with Day 1–4 tasks copied for you  

**Option B — Demo account**

- Email: `builder@karzalay.io`  
- Password: `builder123`  
- Login → http://localhost:3000/karzalay/me  

**Founder view (see assignments):**

- `founder@karzalay.io` / `karzalay123` → http://localhost:3000/karzalay/hq  

---

## Step 2 — Your dashboard

| URL | What it is |
|-----|------------|
| `/karzalay/me` | **Your sprint** — mark tasks Start / Done |
| `/karzalay/hq` | Founder sees your progress |
| `/dashboard` | **Product desk** — standups, ship, Jira (after integrations) |

Work through tasks **in order** on `/karzalay/me`. Each task tells you what to do.

---

## GitHub {#github}

1. Create GitHub OAuth App: https://github.com/settings/developers  
   - Homepage: `http://localhost:3000`  
   - Callback: `http://localhost:3000/api/integrations/github/callback`  
2. Add to `.env`:
   ```
   GITHUB_CLIENT_ID=...
   GITHUB_CLIENT_SECRET=...
   ```
3. Restart `npm run dev`  
4. Login as you → `/dashboard/settings` → Connect GitHub  
5. Use **your** GitHub account — Ship page shows **your real PRs** and commits count toward **your streak** on GitHub (we display activity in hub; streak is on github.com)

**Task:** Push a commit to `virtual-office` (or your fork) on a branch — see it on `/dashboard/code`.

---

## Jira {#jira}

1. https://developer.atlassian.com/console/myapps/ → Create OAuth 2.0 app  
2. Callback: `http://localhost:3000/api/integrations/jira/callback`  
3. In **Permissions → Jira API**, add only: `read:jira-work` and `write:jira-work` (`offline_access` is not in the console — our app adds it when you click Connect)  
4. `.env`:
   ```
   ATLASSIAN_CLIENT_ID=...
   ATLASSIAN_CLIENT_SECRET=...
   ```
5. Connect at `/dashboard/settings`  
6. `/dashboard/tasks` shows **your** assigned issues  

---

## Discord {#discord}

1. https://discord.com/developers/applications → New app  
2. Bot → add token to `.env` `DISCORD_BOT_TOKEN`  
3. OAuth2 redirect: `http://localhost:3000/api/integrations/discord/callback`  
4. Enable intents: Server Members, Voice State  
5. Invite bot to your server; copy Guild ID + Working voice channel ID  
6. `/dashboard/settings` → connect account + set channel IDs  
7. Join voice channel → `/dashboard/presence` shows AVAILABLE  

---

## Free hosting {#hosting}

**App:** [Vercel](https://vercel.com) (free hobby)

1. Push repo to **your** GitHub  
2. Import project on Vercel  
3. Env vars: copy all from `.env` (generate new `AUTH_SECRET` for prod)  

**Database:** [Neon](https://neon.tech) or [Turso](https://turso.tech) free tier  

1. Create Postgres DB  
2. `DATABASE_URL=postgresql://...`  
3. `npx prisma db push` against prod once  
4. Run seed: `npm run db:seed-karzalay` locally pointing at prod URL (careful)  

**Update OAuth callbacks** to `https://YOUR-APP.vercel.app/api/integrations/.../callback`

**Discord bot:** Must run 24/7 for presence — use [Fly.io](https://fly.io) free allowance or run bot on a small VPS; for demo, local bot is OK.

---

## Verify {#verify}

After Day 4 task: open `/prototype/verify/wr_demo_7f3a9c` (wireframe).  
Production slice (coming): generate signed report from **your** standup + GitHub + Jira data.

---

## 4-day summary

| Day | Theme | You prove |
|-----|--------|-----------|
| 1 | Setup + GitHub | Repo runs, you're on /karzalay/me, real GitHub connected, first push |
| 2 | Jira + Discord + standup | All 3 integrations, standup in DB, presence works |
| 3 | Build + deploy | Complete a real task in hub, live on Vercel |
| 4 | Verify + handoff | HR link demo, teach one teammate to join |

---

## When stuck

1. Mark task **IN_PROGRESS** on `/karzalay/me`  
2. Read error in terminal  
3. Ask in chat with: task title + screenshot + what you expected  

Founder re-assigns or resets tasks:

```bash
npm run db:seed-karzalay
```

---

## What we build AFTER you finish

1. Hosted startups apply to Karzalay (not just HQ)  
2. Their founders get wireframe dashboard (`/prototype/karzalay/founder`)  
3. Their members get desk (`/prototype/karzalay/member/desk`)  
4. You already dogfooded it here first.
