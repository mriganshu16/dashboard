import Link from "next/link";
import { KarzalayMemberShell } from "@/components/prototype/karzalay-member-shell";
import { WireZone, WireButton } from "@/components/prototype/wireframe-zone";

export default function MemberStandupPage() {
  return (
    <KarzalayMemberShell pageTitle="Standup — Step 1 of demo" mode="connected">
      <div className="mx-auto max-w-xl space-y-6">
        <p className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-200">
          Demo flow · Step 1 of 4 — after submit, continue to My work
        </p>
        <WireZone id="WF-S-M" title="Today's standup form" description="Submitted in hub — not Slack">
          <label className="block text-sm text-zinc-500">Yesterday</label>
          <textarea
            readOnly
            className="mt-1 w-full rounded border border-zinc-700 bg-zinc-950 p-3 text-sm"
            rows={2}
            defaultValue="Reviewed verify page wireframe with founder"
          />
          <label className="mt-3 block text-sm text-zinc-500">Today</label>
          <textarea
            readOnly
            className="mt-1 w-full rounded border border-zinc-700 bg-zinc-950 p-3 text-sm"
            rows={2}
            defaultValue="Implement /verify layout + signing stub"
          />
          <label className="mt-3 block text-sm text-zinc-500">Blockers</label>
          <textarea
            readOnly
            className="mt-1 w-full rounded border border-zinc-700 bg-zinc-950 p-3 text-sm"
            rows={1}
            defaultValue="None"
          />
        </WireZone>
        <WireButton
          primary
          label="Submit standup (mock) → Step 2"
          href="/prototype/karzalay/member/work"
        />
        <WireButton label="← Demo task" href="/prototype/karzalay/member/demo-task" />
      </div>
    </KarzalayMemberShell>
  );
}
