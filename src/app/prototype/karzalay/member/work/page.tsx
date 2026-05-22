import Link from "next/link";
import { KarzalayMemberShell } from "@/components/prototype/karzalay-member-shell";
import { WireZone, WireButton } from "@/components/prototype/wireframe-zone";
import { MEMBER_MY_WORK, DEMO_TASK } from "@/lib/prototype/karzalay-mock";

export default function MemberWorkPage() {
  return (
    <KarzalayMemberShell pageTitle="My work — Step 2 of demo" mode="connected">
      <div className="mx-auto max-w-xl space-y-6">
        <p className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-200">
          Demo flow · Step 2 of 4 — move {DEMO_TASK.key} to In Progress
        </p>
        <WireZone id="WF-W-M" title="Your Jira tasks (wrapper)" description="Move status here — Open in Jira for deep edits">
          <ul className="space-y-2">
            {MEMBER_MY_WORK.map((t) => (
              <li
                key={t.key}
                className={`rounded-lg border p-4 ${t.active ? "border-emerald-500/50 bg-emerald-500/5" : "border-zinc-700"}`}
              >
                <p className="font-mono text-xs text-emerald-400">{t.key}</p>
                <p className="font-medium text-white">{t.summary}</p>
                <p className="mt-1 text-xs text-zinc-500">Status: {t.status}</p>
                {t.active && (
                  <div className="mt-3 flex gap-2">
                    <WireButton label="→ In Progress (mock)" href="/prototype/karzalay/member/ship" primary />
                    <span className="text-xs text-zinc-500">Open in Jira ↗ (deep link)</span>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </WireZone>
        <WireButton primary label="Done — Step 3: Ship" href="/prototype/karzalay/member/ship" />
        <WireButton label="← Standup" href="/prototype/karzalay/member/standup" />
      </div>
    </KarzalayMemberShell>
  );
}
