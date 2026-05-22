import Link from "next/link";
import { KARZALAY } from "@/lib/prototype/karzalay-mock";

const flows = [
  {
    title: "Before dashboard (not built yet — product flow)",
    steps: [
      "Applicant fills: idea, team size, tier interest → karzalay.com/apply",
      "Karzalay admin reviews → Approve / Reject",
      "Approved founder gets email → Set password → Lands on Home (WF-00)",
    ],
  },
  {
    title: "Founder Home — what each click does",
    steps: [
      "WF-01a Team online → /prototype/karzalay/founder/team",
      "WF-01b Work in flight → /prototype/karzalay/founder/work",
      "WF-02 Assign work → /prototype/karzalay/founder/work (modal on that page)",
      "WF-02 View team → /prototype/karzalay/founder/team",
      "WF-02 Hiring → /prototype/karzalay/founder/hiring",
      "WF-03 Today item → /prototype/karzalay/founder/standups or hiring",
      "WF-04 Team snapshot → /prototype/karzalay/founder/team",
    ],
  },
  {
    title: "Sidebar (always visible)",
    steps: [
      "Home → founder landing",
      "Team → roster + presence + standup status",
      "Work → assign + board + delegate-to-lead",
      "Standups → compliance + blockers",
      "Hiring → pipeline (Growth tier)",
      "Office → integrations + tier",
      "Reports → signed verify links",
    ],
  },
];

export default function KarzalayMapPage() {
  return (
    <div className="min-h-screen bg-[#111318] px-6 py-10 text-zinc-100">
      <Link href="/prototype/karzalay/founder" className="text-sm text-amber-400 hover:underline">
        ← Founder Home
      </Link>
      <h1 className="mt-4 text-2xl font-bold">{KARZALAY.cityName} — click map</h1>
      <p className="mt-2 max-w-2xl text-zinc-400">
        Use this page while reviewing wireframes. Every box labeled WF-* on Home corresponds to a
        destination below.
      </p>
      <div className="mt-10 space-y-8">
        {flows.map((f) => (
          <section key={f.title} className="rounded-lg border border-dashed border-zinc-700 p-6">
            <h2 className="font-semibold text-amber-200">{f.title}</h2>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-zinc-400">
              {f.steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </section>
        ))}
      </div>
      <pre className="mt-10 overflow-x-auto rounded-lg bg-zinc-950 p-4 text-xs text-zinc-500">
{`┌─────────────────────────────────────────────────────────────┐
│  SIDEBAR          │  HOME (founder lands here)              │
│  · Home           │  WF-00 Welcome + tier                   │
│  · Team ──────────┼──► WF-01a/b/c  three KPIs only          │
│  · Work ──────────┼──► WF-02  Assign | Team | Hiring      │
│  · Standups       │  WF-03  Today (2 items max)           │
│  · Hiring         │  WF-04  Team snapshot → Team page     │
│  · Office         │                                         │
│  · Reports        │                                         │
└─────────────────────────────────────────────────────────────┘`}
      </pre>
    </div>
  );
}
