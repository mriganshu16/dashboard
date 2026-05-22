import Link from "next/link";
import { KarzalayMemberShell } from "@/components/prototype/karzalay-member-shell";
import { WireZone, WireButton } from "@/components/prototype/wireframe-zone";
import { DEMO_TASK } from "@/lib/prototype/karzalay-mock";
import { CheckCircle2 } from "lucide-react";

export default function DemoTaskCompletePage() {
  const stepsDone = DEMO_TASK.steps.map((s) => ({ ...s, done: true }));

  return (
    <KarzalayMemberShell pageTitle="Demo task — complete!" mode="connected">
      <div className="mx-auto max-w-xl space-y-6 text-center">
        <CheckCircle2 className="mx-auto h-16 w-16 text-emerald-500" />
        <h2 className="text-2xl font-bold text-white">All steps done (mock)</h2>
        <p className="text-zinc-400">
          {DEMO_TASK.key} marked complete. Founder sees it on Work board. Activity logged for future Work Report.
        </p>

        <WireZone id="WF-T-DONE" title="What you just practiced">
          <ol className="space-y-2 text-left text-sm text-zinc-400">
            {stepsDone.map((s) => (
              <li key={s.id} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                {s.label}
              </li>
            ))}
          </ol>
        </WireZone>

        <div className="flex flex-wrap justify-center gap-3">
          <WireButton primary label="Back to Desk" href="/prototype/karzalay/member/desk" />
          <WireButton label="Generate proof link" href="/prototype/karzalay/member/proof" />
          <WireButton label="Founder Work board" href="/prototype/karzalay/founder/work" />
        </div>
      </div>
    </KarzalayMemberShell>
  );
}
