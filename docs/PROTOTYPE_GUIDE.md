# Prototype guide — touch & feel before real build

## Open the prototype

```bash
npm run dev
```

Go to **http://localhost:3000/prototype**

No login required. All numbers and names are fake.

## Three screens

| URL | Who it's for | What to judge |
|-----|----------------|---------------|
| `/prototype/founder` | CEO / lead | Alerts, team standups, floor, work scores, HR reports |
| `/prototype/member` | Engineer | Desk, standup form, streaks, Jira board, PRs, verify link |
| `/prototype/verify/wr_demo_7f3a9c` | HR / client | Public proof page — signature valid, metrics, evidence |

## Where to edit (your design playground)

| File | What it controls |
|------|------------------|
| [`src/lib/prototype/mock-data.ts`](../src/lib/prototype/mock-data.ts) | All fake names, stats, team rows, Jira columns |
| [`src/app/prototype/founder/page.tsx`](../src/app/prototype/founder/page.tsx) | Founder layout and sections |
| [`src/app/prototype/member/page.tsx`](../src/app/prototype/member/page.tsx) | Member layout and sections |
| [`src/app/prototype/verify/[reportId]/page.tsx`](../src/app/prototype/verify/[reportId]/page.tsx) | HR verification page (light theme) |
| [`src/components/prototype/`](../src/components/prototype/) | Reusable tiles, cards, presence grid |

Change copy, reorder sections, add/remove StatTiles — then refresh the browser.

## Process (how we build for real later)

```mermaid
flowchart LR
  A[Prototype hardcoded] --> B[You approve UX]
  B --> C[Slice 1 real data]
  C --> D[Slice 2 real data]
  D --> E[Full product]
```

1. **Prototype** — layout only (you are here).
2. **Approve** — lock section order and metrics labels.
3. **Slice** — e.g. standups use real DB; UI component stays the same.
4. **Repeat** — GitHub streak, then signed verify, etc.

## Vocabulary (so we're aligned)

- **Floor** — team-wide view (founder dashboard).
- **Desk** — personal view (member dashboard).
- **Meeting room** — standup window + form.
- **At desk** — Discord voice channel presence.
- **Work Report** — signed JSON + public `/verify` link for HR.

## Next feedback to give

When reviewing, note:

- Missing metrics or too many?
- Founder vs member: should anything move between them?
- Verify page: trustworthy enough for HR?
- Dark theme OK for app vs light theme for verify?

Share screenshots or bullet lists; we edit mock data and JSX before touching Prisma or APIs.
