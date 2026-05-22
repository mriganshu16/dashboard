export const MOCK_STARTUP = {
  name: "Acme Labs",
  org: "Horizon Startup Office",
  timezone: "Asia/Kolkata",
  standupDeadline: "10:30 AM",
};

export const MOCK_FOUNDER = {
  name: "Priya Sharma",
  role: "Founder / CEO",
  email: "priya@acmelabs.io",
};

export const MOCK_MEMBER = {
  name: "Arjun Mehta",
  role: "Full-stack Engineer",
  email: "arjun@acmelabs.io",
  github: "arjun-mehta",
  jiraAccount: "arjun.mehta",
};

export const MOCK_STATS = {
  presenceOnline: 6,
  presenceTotal: 8,
  standupPercent: 87,
  openPrs: 12,
  openIssues: 34,
  sprintHealth: 78,
};

export const MOCK_MEMBER_STATS = {
  standupStreak: 18,
  standupOnTimeRate: 94,
  githubActiveDays: 22,
  githubStreak: 14,
  prsMergedThisMonth: 9,
  reviewsGiven: 6,
  jiraCompleted: 14,
  presenceHoursWeek: 32,
  workScore: 88,
};

export const MOCK_TEAM = [
  {
    id: "1",
    name: "Priya Sharma",
    role: "Founder",
    status: "AVAILABLE",
    channel: "Working Room",
    standupStatus: "SUBMITTED",
    standupOnTime: true,
    yesterday: "Closed seed term sheet follow-ups",
    today: "Investor sync + hiring plan",
    blockers: "",
    githubStreak: 5,
    standupStreak: 21,
    workScore: 92,
  },
  {
    id: "2",
    name: "Arjun Mehta",
    role: "Engineer",
    status: "AVAILABLE",
    channel: "Working Room",
    standupStatus: "SUBMITTED",
    standupOnTime: true,
    yesterday: "Shipped standup deadline job",
    today: "Discord presence bot + verify page",
    blockers: "Waiting on Discord privileged intents",
    githubStreak: 14,
    standupStreak: 18,
    workScore: 88,
  },
  {
    id: "3",
    name: "Sana Khan",
    role: "Engineer",
    status: "IN_CALL",
    channel: "Pairing",
    standupStatus: "LATE",
    standupOnTime: false,
    yesterday: "Jira webhook handler",
    today: "Kanban UI polish",
    blockers: "",
    githubStreak: 9,
    standupStreak: 12,
    workScore: 81,
  },
  {
    id: "4",
    name: "Rohit Das",
    role: "Designer",
    status: "AWAY",
    channel: "Break",
    standupStatus: "SUBMITTED",
    standupOnTime: true,
    yesterday: "Office floor visual pass",
    today: "Verification page UX",
    blockers: "",
    githubStreak: 0,
    standupStreak: 15,
    workScore: 76,
  },
  {
    id: "5",
    name: "Meera Iyer",
    role: "Lead",
    status: "AVAILABLE",
    channel: "Working Room",
    standupStatus: "MISSED",
    standupOnTime: false,
    yesterday: "",
    today: "",
    blockers: "",
    githubStreak: 7,
    standupStreak: 0,
    workScore: 54,
  },
  {
    id: "6",
    name: "Vikram Patel",
    role: "Engineer",
    status: "OFFLINE",
    channel: null,
    standupStatus: "MISSED",
    standupOnTime: false,
    yesterday: "",
    today: "",
    blockers: "PTO — calendar block",
    githubStreak: 3,
    standupStreak: 0,
    workScore: 41,
  },
];

export const MOCK_ALERTS = [
  { id: "a1", severity: "high", text: "Meera Iyer missed standup — window closed 12m ago" },
  { id: "a2", severity: "medium", text: "Sana Khan submitted standup late today" },
  { id: "a3", severity: "low", text: "GitHub sync degraded for Acme Labs (token expires in 3d)" },
];

export const MOCK_INTEGRATIONS = [
  { name: "Discord", connected: true, health: "healthy" },
  { name: "GitHub", connected: true, health: "degraded" },
  { name: "Jira", connected: true, health: "healthy" },
];

export const MOCK_PRS = [
  { id: 1, title: "feat: Ed25519 work report signing", repo: "acme/virtual-office", author: "arjun-mehta", reviews: 1, status: "open", url: "#" },
  { id: 2, title: "fix: standup grace window in IST", repo: "acme/virtual-office", author: "sana-khan", reviews: 2, status: "open", url: "#" },
  { id: 3, title: "ui: office floor presence grid", repo: "acme/virtual-office", author: "rohit-das", reviews: 0, status: "open", url: "#" },
];

export const MOCK_MY_PRS = [
  { id: 1, title: "feat: prototype founder dashboard", repo: "acme/virtual-office", status: "open", ci: "passing", url: "#" },
  { id: 2, title: "chore: webhook idempotency store", repo: "acme/api", status: "review", ci: "pending", url: "#" },
];

export const MOCK_REVIEWS_NEEDED = [
  { id: 3, title: "Jira cache invalidation on issue update", repo: "acme/virtual-office", author: "sana-khan", url: "#" },
];

export const MOCK_JIRA_COLUMNS = [
  {
    status: "In Progress",
    items: [
      { key: "ACME-42", summary: "Public /verify page", priority: "High", assignee: "Arjun Mehta", url: "#" },
      { key: "ACME-38", summary: "WorkMetricDaily rollup cron", priority: "Medium", assignee: "Sana Khan", url: "#" },
    ],
  },
  {
    status: "In Review",
    items: [
      { key: "ACME-35", summary: "Discord voice-state handler", priority: "High", assignee: "Arjun Mehta", url: "#" },
    ],
  },
  {
    status: "To Do",
    items: [
      { key: "ACME-44", summary: "W3C VC export (phase 2)", priority: "Low", assignee: "Arjun Mehta", url: "#" },
      { key: "ACME-40", summary: "Manager alert emails", priority: "Medium", assignee: "Meera Iyer", url: "#" },
    ],
  },
  {
    status: "Done",
    items: [
      { key: "ACME-30", summary: "Standup team board UI", priority: "Medium", assignee: "Sana Khan", url: "#" },
    ],
  },
];

export const MOCK_ACTIVITY = [
  { at: "10:02 AM", type: "standup", text: "Submitted standup on time" },
  { at: "9:45 AM", type: "presence", text: "Joined Working Room (Discord)" },
  { at: "Yesterday 6:10 PM", type: "github", text: "Merged PR #128 — standup deadline job" },
  { at: "Yesterday 2:30 PM", type: "jira", text: "Moved ACME-35 → In Review" },
  { at: "Yesterday 11:00 AM", type: "standup", text: "Submitted standup on time" },
];

export const MOCK_GITHUB_CONTRIBUTIONS = [
  3, 1, 4, 2, 0, 5, 3, 4, 2, 6, 3, 4, 0, 2, 5, 4, 3, 1, 4, 5, 2, 3, 4, 6, 3, 2, 4, 5, 3, 4,
];

export const MOCK_WORK_REPORT = {
  id: "wr_demo_7f3a9c",
  subject: MOCK_MEMBER,
  startup: MOCK_STARTUP.name,
  period: { from: "2026-04-01", to: "2026-04-30" },
  issuedAt: "2026-05-01T08:00:00Z",
  expiresAt: "2026-08-01T08:00:00Z",
  signatureValid: true,
  signedBy: "Virtual Office (did:web:virtualoffice.app)",
  claims: {
    standupOnTimeRate: 0.94,
    standupStreakDays: 18,
    githubActiveDays: 22,
    githubStreakDays: 14,
    jiraIssuesCompleted: 14,
    prsMerged: 9,
    reviewsGiven: 6,
    presenceHours: 128,
    workScore: 88,
  },
  evidence: [
    { type: "GitHub", label: "arjun-mehta — 9 merged PRs", url: "https://github.com/arjun-mehta" },
    { type: "Jira", label: "14 issues completed", url: "https://acmelabs.atlassian.net" },
    { type: "Standups", label: "18-day on-time streak", url: "#" },
  ],
};

export const MOCK_FOUNDER_REPORTS = [
  { member: "Arjun Mehta", reportId: "wr_demo_7f3a9c", issued: "May 1", expires: "Aug 1", score: 88 },
  { member: "Sana Khan", reportId: "wr_demo_2b1e4d", issued: "Apr 28", expires: "Jul 28", score: 81 },
];
