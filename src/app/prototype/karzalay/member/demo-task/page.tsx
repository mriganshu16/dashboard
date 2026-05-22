import Link from "next/link";
import { KarzalayMemberShell } from "@/components/prototype/karzalay-member-shell";
import { WireZone, WireButton } from "@/components/prototype/wireframe-zone";
import { DEMO_TASK } from "@/lib/prototype/karzalay-mock";
import { CheckCircle2, Circle, ArrowRight } from "lucide-react";

export default function DemoTaskPage() {
  return (
    <KarzalayMemberShell pageTitle="Demo task — complete the flow" mode="connected">
      <div className="mx-auto max-w-2xl space-y-6">
        <WireZone id="WF-T0" title="Assignment detail" description="What founder assigned — you work from here">
          <p className="font-mono text-emerald-400">{DEMO_TASK.key}</p>
          <h2 className="mt-1 text-xl font-bold text-white">{DEMO_TASK.title}</h2>
          <p className="mt-3 text-sm text-zinc-400">{DEMO_TASK.description}</p>
          <dl className="mt-4 grid grid-cols-2 gap-2 text-xs text-zinc-500">
            <dt>Assigned by</dt>
            <dd className="text-zinc-300">{DEMO_TASK.assignedBy}</dd>
            <dt>When</dt>
            <dd className="text-zinc-300">{DEMO_TASK.assignedAt}</dd>
            <dt>Due</dt>
            <dd className="text-zinc-300">{DEMO_TASK.due}</dd>
            <dt>Priority</dt>
            <dd className="text-amber-400">{DEMO_TASK.priority}</dd>
          </dl>
        </WireZone>

        <WireZone
          id="WF-T1"
          title="Steps — click each to do the work in the hub"
          description="This is the 'never leave' path. Every step is a real mock page."
        >
          <ol className="space-y-3">
            {DEMO_TASK.steps.map((step, index) => (
              <li key={step.id}>
                <Link
                  href={step.href}
                  className="flex items-center gap-4 rounded-lg border border-zinc-700 bg-zinc-950/50 p-4 transition hover:border-emerald-500/50 hover:bg-zinc-900"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-zinc-600 text-sm font-medium text-zinc-400">
                    {index + 1}
                  </span>
                  {step.done ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                  ) : (
                    <Circle className="h-5 w-5 text-zinc-600" />
                  )}
                  <span className="flex-1 font-medium text-white">{step.label}</span>
                  <ArrowRight className="h-4 w-4 text-emerald-400" />
                </Link>
              </li>
            ))}
          </ol>
        </WireZone>

        <div className="flex gap-3">
          <WireButton label="← Back to Desk" href="/prototype/karzalay/member/desk" />
          <WireButton
            label="Step 1: Standup"
            href="/prototype/karzalay/member/standup"
            primary
          />
        </div>
      </div>
    </KarzalayMemberShell>
  );
}
