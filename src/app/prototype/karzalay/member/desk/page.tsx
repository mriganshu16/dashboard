import Link from "next/link";
import { KarzalayMemberShell } from "@/components/prototype/karzalay-member-shell";
import { WireZone, WireButton } from "@/components/prototype/wireframe-zone";
import {
  DEMO_TASK,
  MEMBER_DESK_KPIS,
  MEMBER_ONBOARDING_DONE,
  MEMBER_MY_WORK,
  MEMBER_SHIP,
} from "@/lib/prototype/karzalay-mock";
import { CheckCircle2 } from "lucide-react";

export default function MemberDeskPage() {
  return (
    <KarzalayMemberShell pageTitle="Desk — full hub (integrations connected)" mode="connected">
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="flex flex-wrap gap-2 text-xs">
          {MEMBER_ONBOARDING_DONE.map((i) => (
            <Link
              key={i.id}
              href={i.href}
              className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-1 text-emerald-300 hover:bg-emerald-500/20"
            >
              <CheckCircle2 className="h-3 w-3" />
              {i.label}
            </Link>
          ))}
        </div>

        <WireZone
          id="WF-M10"
          title="Today's focus"
          description="Assigned work from founder — click to run the demo flow"
          href="/prototype/karzalay/member/demo-task"
        >
          <div className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-4">
            <p className="font-mono text-sm text-emerald-400">{DEMO_TASK.key}</p>
            <p className="mt-1 font-semibold text-white">{DEMO_TASK.title}</p>
            <p className="mt-2 text-xs text-zinc-500">
              From {DEMO_TASK.assignedBy} · Due {DEMO_TASK.due}
            </p>
            <p className="mt-3 text-sm font-medium text-emerald-400">
              Open task & walk through steps →
            </p>
          </div>
        </WireZone>

        <div className="grid gap-4 sm:grid-cols-3">
          <WireZone id="WF-M11" title="Standup" href="/prototype/karzalay/member/standup">
            <p className="text-lg font-bold text-amber-400">{MEMBER_DESK_KPIS.standup}</p>
            <p className="text-xs text-zinc-500">Due 10:30 AM · submit in hub</p>
          </WireZone>
          <WireZone id="WF-M12" title="My work" href="/prototype/karzalay/member/work">
            <p className="text-lg font-bold text-white">{MEMBER_MY_WORK.length} tasks</p>
            <p className="text-xs text-zinc-500">Jira wrapper · move status here</p>
          </WireZone>
          <WireZone id="WF-M13" title="Ship" href="/prototype/karzalay/member/ship">
            <p className="text-lg font-bold text-white">{MEMBER_DESK_KPIS.prs}</p>
            <p className="text-xs text-zinc-500">PRs · open in GitHub when needed</p>
          </WireZone>
        </div>

        <WireZone
          id="WF-M14"
          title="At desk"
          description="Join Discord Working Room — presence updates automatically"
          href="/prototype/karzalay/member/presence"
        >
          <p className="text-sm text-zinc-400">
            Status: <span className="text-emerald-400">Offline</span> — click to see how going online works
          </p>
          <WireButton label="Go to At desk" href="/prototype/karzalay/member/presence" />
        </WireZone>

        <WireZone id="WF-M15" title="Never leave — how it fits together">
          <ol className="list-decimal space-y-2 pl-5 text-sm text-zinc-400">
            <li>Morning: submit standup on Desk (WF-M11)</li>
            <li>Open focus task → complete steps without opening 4 apps (WF-M10)</li>
            <li>Move Jira + open PR from hub; code still happens in IDE/GitHub</li>
            <li>Join voice channel when working (WF-M14)</li>
            <li>End of month: generate proof link for HR (sidebar Proof)</li>
          </ol>
        </WireZone>

        <div className="flex flex-wrap gap-3">
          <WireButton label="Start demo task flow" href="/prototype/karzalay/member/demo-task" primary />
          <WireButton label="Member click map" href="/prototype/karzalay/member/map" />
        </div>
      </div>
    </KarzalayMemberShell>
  );
}
