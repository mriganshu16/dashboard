import Link from "next/link";
import { KARZALAY } from "@/lib/prototype/karzalay-mock";

const flows = [
  {
    title: "A — First login (integrations missing)",
    steps: [
      "/prototype/karzalay/member — WF-M0 Welcome",
      "Click Discord → /member/connect/discord → back to /member/connect",
      "Repeat GitHub, Jira",
      "WF-M2 → /prototype/karzalay/member/desk",
    ],
  },
  {
    title: "B — Desk (never leave hub)",
    steps: [
      "/prototype/karzalay/member/desk — WF-M10 focus task",
      "WF-M11 Standup → /member/standup",
      "WF-M12 My work → /member/work",
      "WF-M13 Ship → /member/ship",
      "WF-M14 At desk → /member/presence",
      "Sidebar Proof → /member/proof → /prototype/verify/...",
    ],
  },
  {
    title: "C — Demo task flow (click in order)",
    steps: [
      "/prototype/karzalay/member/demo-task — task detail",
      "Step 1 → /member/standup — submit → ",
      "Step 2 → /member/work — move ACME-42 → ",
      "Step 3 → /member/ship — create PR → ",
      "Step 4 → /member/demo-task/complete — done",
      "Optional → /member/proof or /karzalay/founder/work",
    ],
  },
];

export default function MemberMapPage() {
  return (
    <div className="min-h-screen bg-[#0f1218] px-6 py-10 text-zinc-100">
      <Link href="/prototype/karzalay/member/desk" className="text-sm text-emerald-400 hover:underline">
        ← Member Desk
      </Link>
      <h1 className="mt-4 text-2xl font-bold">{KARZALAY.cityName} — member click map</h1>

      <div className="mt-8 space-y-8">
        {flows.map((f) => (
          <section key={f.title} className="rounded-lg border border-dashed border-zinc-700 p-6">
            <h2 className="font-semibold text-emerald-200">{f.title}</h2>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm">
              {f.steps.map((s) => (
                <li key={s}>
                  {s.startsWith("/") ? (
                    <Link href={s.split(" ")[0]} className="text-emerald-400 hover:underline">
                      {s}
                    </Link>
                  ) : (
                    <span className="text-zinc-400">{s}</span>
                  )}
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>

      <pre className="mt-10 overflow-x-auto rounded-lg bg-zinc-950 p-4 text-xs text-zinc-500">
{`LANDING (/member)          DESK (/member/desk)
     │                            │
     ├─ connect/*                 ├─ demo-task ──► standup ──► work ──► ship ──► complete
     └─ desk (when ready)         ├─ standup / work / ship / presence / proof
`}
      </pre>
    </div>
  );
}
