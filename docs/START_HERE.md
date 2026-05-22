# START HERE — You were hired to build Karzalay

## What happened

The product **already exists** in this repo. The founder (Priya / `founder@karzalay.io`) assigned you a **real 4-day sprint** in the database. You experience it first; then your team; then hosted startups later.

**You are NOT starting from zero.** You are **dogfooding** while extending the product.

---

## Do this now (30 minutes)

```bash
cd /Users/mriganshubora/virtual-office
npm install
npx prisma db push
npm run db:seed-karzalay
npm run dev
```

### Join as yourself

1. Open http://localhost:3000/karzalay/join  
2. Your real name + **your real email** + password  
3. Invite code: `KARZALAY-BUILD`  
4. You land on **http://localhost:3000/karzalay/me** — 16 tasks, Day 1–4  

### Your two dashboards

| URL | Role |
|-----|------|
| **/karzalay/me** | Sprint board — founder assigned tasks, mark Start/Done |
| **/dashboard** | Product — standups, GitHub, Jira, Discord (connect here) |

### See founder view

- Login: `founder@karzalay.io` / `karzalay123`  
- http://localhost:3000/karzalay/hq — watches your progress  

---

## Full instructions

Read **[KARZALAY_YOUR_SPRINT.md](./KARZALAY_YOUR_SPRINT.md)** — GitHub, Jira, Discord `.env` setup, **free Vercel + Neon hosting**.

---

## Day 1 task list (on /karzalay/me)

1. Clone & run locally  
2. Join Karzalay HQ  
3. Connect **real** GitHub  
4. Push first commit (your streak on github.com)  

Mark each **Done** when finished. Founder sees it on HQ.

---

## New chat prompt (if you want AI as teacher later)

Only after you finished Day 1–2 on `/karzalay/me`, open a new chat and paste:

> I'm building Karzalay at `/Users/mriganshubora/virtual-office`. I completed sprint tasks on `/karzalay/me`. Teach me one implementation slice at a time for [specific feature]. Read `docs/KARZALAY_YOUR_SPRINT.md` and `prisma/schema.prisma`. Do not rebuild what already works.

---

## Wireframes (UX reference only)

- `/prototype/karzalay/founder` — hosted company founder  
- `/prototype/karzalay/member/desk` — hosted company member  

Build those **after** Karzalay HQ sprint feels right.
