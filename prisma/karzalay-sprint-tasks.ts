/**
 * Founder (AI) → Builder sprint: ship Karzalay virtual office from zero to production.
 * Assignee is set at seed time (builder template or KARZALAY_BUILDER_EMAIL).
 */
export type SprintTask = {
  day: number;
  order: number;
  title: string;
  description: string;
  taskType: string;
  docPath?: string;
};

export const KARZALAY_PRODUCTION_SPRINT: SprintTask[] = [
  // Day 0 — Live on your domain
  {
    day: 0,
    order: 1,
    title: "Deploy app to your domain (Vercel + Neon)",
    description:
      "Follow docs/DEPLOY_PRODUCTION.md: push repo to GitHub, create Neon Postgres, import on Vercel, add env vars, point your purchased domain. AUTH_URL must be https://YOUR-DOMAIN (no trailing slash). Run prisma db push + npm run db:seed-karzalay against production DB once.",
    taskType: "SETUP",
    docPath: "docs/DEPLOY_PRODUCTION.md",
  },
  {
    day: 0,
    order: 2,
    title: "Join Karzalay HQ on production (your real email)",
    description:
      "Open https://YOUR-DOMAIN/karzalay/join — use YOUR email and password (not builder@karzalay.io). Invite code: KARZALAY-BUILD. You become the employee; founder@karzalay.io is the AI founder account.",
    taskType: "SETUP",
  },
  {
    day: 0,
    order: 3,
    title: "Update OAuth apps for production URLs",
    description:
      "GitHub, Jira, Discord developer consoles: change callback URLs to https://YOUR-DOMAIN/api/integrations/.../callback. Update Vercel env vars. Redeploy if needed. Connect all three on /dashboard/settings.",
    taskType: "INTEGRATION",
    docPath: "docs/OAUTH_SETUP_STEP_BY_STEP.md",
  },
  // Day 1 — Use the office like a real employee
  {
    day: 1,
    order: 1,
    title: "First day: open your office dashboard",
    description:
      "Sign in → /dashboard. This is your daily desk: standups, team board, office floor, tasks, code. Bookmark it. Karzalay HQ is the company; you are a member.",
    taskType: "BUILD",
  },
  {
    day: 1,
    order: 2,
    title: "Submit today's standup (required)",
    description:
      "On /dashboard or /dashboard/standups fill Yesterday, Today, Blockers and submit before the deadline (Asia/Kolkata 10:30 in seed). Founder sees compliance on /karzalay/hq. Do this every workday while building.",
    taskType: "BUILD",
  },
  {
    day: 1,
    order: 3,
    title: "Connect GitHub + add your repo",
    description:
      "Settings → Connect GitHub → add owner/repo for virtual-office. Open /dashboard/code — confirm your real PRs appear. Note any UX bugs in a standup blocker.",
    taskType: "INTEGRATION",
  },
  {
    day: 1,
    order: 4,
    title: "Connect Jira + review My Work",
    description:
      "Settings → Connect Jira (owner account or enable sharing on Atlassian app). Open /dashboard/tasks. If empty, create one test issue assigned to you in Jira.",
    taskType: "INTEGRATION",
  },
  {
    day: 1,
    order: 5,
    title: "Dogfood log #1 — list dashboard inconveniences",
    description:
      "Use the product for 30 min. Write 3+ friction points (navigation, standup, integrations, mobile, errors) in today's standup blockers OR a notes file. These drive your fix tasks below.",
    taskType: "BUILD",
  },
  // Day 2 — Understand the codebase
  {
    day: 2,
    order: 1,
    title: "Map the repo: auth, tenancy, integrations",
    description:
      "Read README.md and src/lib/integrations/. Trace: login → getActiveStartupContext → dashboard data. Understand Organization → Startup → Member. Mark task IN_PROGRESS on /karzalay/me when you start.",
    taskType: "SETUP",
  },
  {
    day: 2,
    order: 2,
    title: "Standup + team board: fix one annoyance you found",
    description:
      "Pick the worst standup/dashboard UX issue from Day 1. Implement a small fix in src/components/standup/ or dashboard page. Push to GitHub; mention in standup.",
    taskType: "CODE",
  },
  {
    day: 2,
    order: 3,
    title: "Settings & connect flow: fix one annoyance",
    description:
      "Improve integration connect errors, banners, or redirect back to /karzalay/me. Small PR — dogfooding means you feel pain first then fix it.",
    taskType: "CODE",
  },
  {
    day: 2,
    order: 4,
    title: "Submit standup + check office floor",
    description:
      "Daily standup on production. Visit /dashboard/presence — connect Discord if ready; join working voice channel and verify status updates (or document blocker).",
    taskType: "BUILD",
  },
  // Day 3 — Core dashboard slices
  {
    day: 3,
    order: 1,
    title: "Polish dashboard home (control tower)",
    description:
      "Improve /dashboard: clearer CTAs when integrations missing, link to /karzalay/me sprint, show Karzalay HQ context. Match wireframe intent at /prototype/karzalay/member/desk where helpful.",
    taskType: "CODE",
  },
  {
    day: 3,
    order: 2,
    title: "Tasks page: Jira wrapper usable daily",
    description:
      "Make /dashboard/tasks reliable: empty states, error messages, link to Jira. Optional: quick comment or open-in-Jira prominence.",
    taskType: "CODE",
  },
  {
    day: 3,
    order: 3,
    title: "Code page: GitHub wrapper usable daily",
    description:
      "Make /dashboard/code show PRs/reviews without confusion. Document how to add repos in settings on the page itself.",
    taskType: "CODE",
  },
  {
    day: 3,
    order: 4,
    title: "Team + standups pages for founder visibility",
    description:
      "Founder uses /karzalay/hq — ensure your standups appear. Improve /dashboard/team or team board so 'who submitted today' is obvious.",
    taskType: "CODE",
  },
  // Day 4 — Discord + office ecosystem
  {
    day: 4,
    order: 1,
    title: "Connect Discord (production)",
    description:
      "Discord dev portal: bot token, OAuth, voice intents. Settings: connect account + guild + working channel IDs. docs/OAUTH_SETUP_STEP_BY_STEP.md",
    taskType: "INTEGRATION",
  },
  {
    day: 4,
    order: 2,
    title: "Office overview + /office for Karzalay",
    description:
      "Review /office startup directory. Ensure Karzalay HQ shows integration health and standup compliance. Fix anything broken for your tenant.",
    taskType: "CODE",
  },
  {
    day: 4,
    order: 3,
    title: "Cron: standup missed/late on Vercel",
    description:
      "Set up Vercel cron or external cron hitting POST /api/cron/standups with CRON_SECRET. Verify late/missed states after deadline.",
    taskType: "SETUP",
    docPath: "docs/DEPLOY_PRODUCTION.md",
  },
  {
    day: 4,
    order: 4,
    title: "Daily standup + sprint board update",
    description:
      "Submit standup. On /karzalay/me mark completed tasks Done. Founder (founder@karzalay.io) can review /karzalay/hq — you are the builder.",
    taskType: "BUILD",
  },
  // Day 5 — Production hardening
  {
    day: 5,
    order: 1,
    title: "Mobile + layout pass on dashboard",
    description:
      "Use dashboard on phone or narrow window. Fix broken sidebar, standup form, or overflow issues.",
    taskType: "CODE",
  },
  {
    day: 5,
    order: 2,
    title: "Security: secrets, AUTH_SECRET, ENCRYPTION_KEY",
    description:
      "Confirm production uses new random AUTH_SECRET and ENCRYPTION_KEY (not dev defaults). .env never committed. Vercel env only.",
    taskType: "SETUP",
    docPath: "docs/DEPLOY_PRODUCTION.md",
  },
  {
    day: 5,
    order: 3,
    title: "Onboarding path for next hire",
    description:
      "Test /karzalay/join with a second email (friend) or document invite flow. Ensure they land on sprint + dashboard with standup.",
    taskType: "BUILD",
  },
  {
    day: 5,
    order: 4,
    title: "Push deploy: production redeploy from main",
    description:
      "Merge fixes to main; Vercel auto-deploys. Smoke test: login, standup, GitHub, Jira on live domain.",
    taskType: "SETUP",
  },
  // Day 6 — Finish line
  {
    day: 6,
    order: 1,
    title: "Karzalay HQ founder dashboard polish",
    description:
      "Improve /karzalay/hq: builder progress, links to live dashboard, founder message. Wireframe reference: /prototype/karzalay/founder",
    taskType: "CODE",
  },
  {
    day: 6,
    order: 2,
    title: "Document: dogfooding fixes shipped",
    description:
      "Add docs/KARZALAY_DOGFOOD_RETRO.md listing problems found vs fixes merged. Submit final standup with retro.",
    taskType: "BUILD",
  },
  {
    day: 6,
    order: 3,
    title: "Work report / verify (prototype or MVP)",
    description:
      "Visit /prototype/verify for UX target. If time: start real signed report from standup+GitHub+Jira data. Otherwise mark done when prototype demoed to founder.",
    taskType: "VERIFY",
  },
  {
    day: 6,
    order: 4,
    title: "Sprint complete: handoff to hosted startups",
    description:
      "All /karzalay/me tasks Done. Dashboard live on your domain. Karzalay HQ dogfooded. Next: hosted startups apply (future phase). Celebrate in standup.",
    taskType: "BUILD",
  },
];
