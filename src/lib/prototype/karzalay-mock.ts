export const KARZALAY = {
  cityName: "Karzalay",
  tagline: "Simulated startup city",
};

export const FOUNDER_COMPANY = {
  name: "NovaPay",
  slug: "novapay",
  ideaPitch: "UPI-lite for campus merchants",
  tier: "growth" as const, // free | growth | enterprise
  tierLabel: "Growth Office",
  tierDescription: "Paid — full office structure, hiring, assign-to-lead",
  approvedAt: "2026-04-12",
  standupWindow: "10:30 AM IST",
};

export const FOUNDER = {
  name: "Priya Sharma",
  email: "priya@novapay.io",
};

export const FOUNDER_KPIS = {
  teamOnline: { value: "4/6", label: "Team online now" },
  workInFlight: { value: "11", label: "Tasks in flight" },
  needsAttention: { value: "2", label: "Needs your attention" },
};

export const FOUNDER_TODAY = [
  { id: "1", text: "Arjun has not submitted standup (due in 18 min)", action: "Nudge", href: "/prototype/karzalay/founder/standups" },
  { id: "2", text: "3 candidates in hiring — review offer for Backend", action: "Review", href: "/prototype/karzalay/founder/hiring" },
];

export const FOUNDER_TEAM_SNAPSHOT = [
  { name: "Arjun M.", role: "Engineer", status: "online", standup: "done" },
  { name: "Sana K.", role: "Engineer", status: "online", standup: "late" },
  { name: "Rohit D.", role: "Design", status: "away", standup: "done" },
  { name: "Meera I.", role: "Lead", status: "offline", standup: "missed" },
];

export const MEMBER = {
  name: "Arjun Mehta",
  email: "arjun@novapay.io",
  role: "Engineer",
  layoutPreset: "Engineer desk", // set by founder at hire
  isLead: false,
};

export const MEMBER_ONBOARDING = [
  { id: "discord", label: "Connect Discord", desc: "For at-desk presence", done: false, href: "/prototype/karzalay/member/connect/discord" },
  { id: "github", label: "Connect GitHub", desc: "Track PRs & commits", done: false, href: "/prototype/karzalay/member/connect/github" },
  { id: "jira", label: "Connect Jira", desc: "Your assigned tasks", done: false, href: "/prototype/karzalay/member/connect/jira" },
];

export const MEMBER_ONBOARDING_DONE = [
  { id: "discord", label: "Discord connected", desc: "Working Room voice channel", done: true, href: "/prototype/karzalay/member/presence" },
  { id: "github", label: "GitHub connected", desc: "arjun-mehta", done: true, href: "/prototype/karzalay/member/ship" },
  { id: "jira", label: "Jira connected", desc: "NovaPay board", done: true, href: "/prototype/karzalay/member/work" },
];

export const DEMO_TASK = {
  id: "task-acme-42",
  key: "ACME-42",
  title: "Build public /verify page for Work Reports",
  assignedBy: "Priya Sharma (Founder)",
  assignedAt: "Today 9:00 AM",
  due: "Friday",
  priority: "High",
  description:
    "HR opens a link and sees signed metrics. Use the prototype at /prototype/verify as reference. Wire Ed25519 later.",
  steps: [
    { id: "s1", label: "Submit today's standup", done: false, href: "/prototype/karzalay/member/standup" },
    { id: "s2", label: "Move ACME-42 to In Progress in Jira", done: false, href: "/prototype/karzalay/member/work" },
    { id: "s3", label: "Create branch & open PR on GitHub", done: false, href: "/prototype/karzalay/member/ship" },
    { id: "s4", label: "Mark task complete in hub", done: false, href: "/prototype/karzalay/member/demo-task/complete" },
  ],
};

export const DEMO_TASK_IN_PROGRESS = {
  ...DEMO_TASK,
  steps: [
    { ...DEMO_TASK.steps[0], done: true },
    { ...DEMO_TASK.steps[1], done: true },
    { ...DEMO_TASK.steps[2], done: false },
    { ...DEMO_TASK.steps[3], done: false },
  ],
};

export const MEMBER_DESK_KPIS = {
  focusTask: "1 due today",
  standup: "Not submitted",
  prs: "2 open",
};

export const MEMBER_MY_WORK = [
  { key: "ACME-42", summary: "Build public /verify page", status: "In Progress", active: true },
  { key: "ACME-38", summary: "WorkMetricDaily rollup cron", status: "To Do", active: false },
];

export const MEMBER_SHIP = [
  { title: "feat: verify page layout", status: "open", ci: "passing", reviews: 1 },
  { title: "chore: webhook idempotency", status: "draft", ci: "—", reviews: 0 },
];

export const TIERS = [
  {
    id: "free",
    name: "Community Host",
    price: "Free",
    requirement: "Submit idea → Karzalay review → approval",
    includes: ["Basic dashboard", "Standups", "Up to 3 members", "Manual work assign"],
  },
  {
    id: "growth",
    name: "Growth Office",
    price: "Paid",
    requirement: "Onboarding fee + monthly",
    includes: ["Full founder dashboard", "Hiring pipeline", "Assign to leads", "Discord office", "Work reports"],
  },
  {
    id: "enterprise",
    name: "Enterprise Wing",
    price: "Custom",
    requirement: "Karzalay partnership",
    includes: ["Everything in Growth", "HR verify links", "Custom member layouts", "Priority support"],
  },
];
