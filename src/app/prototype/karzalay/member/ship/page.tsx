import { KarzalayMemberShell } from "@/components/prototype/karzalay-member-shell";
import { WireZone, WireButton } from "@/components/prototype/wireframe-zone";
import { MEMBER_SHIP, DEMO_TASK } from "@/lib/prototype/karzalay-mock";

export default function MemberShipPage() {
  return (
    <KarzalayMemberShell pageTitle="Ship — Step 3 of demo" mode="connected">
      <div className="mx-auto max-w-xl space-y-6">
        <p className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-200">
          Demo flow · Step 3 of 4 — code in IDE, PR tracked here
        </p>
        <WireZone id="WF-SH-M" title="Create PR for demo task" description="Hub opens GitHub with branch name prefilled — push happens on GitHub">
          <p className="text-sm text-zinc-400 mb-3">
            Suggested branch: <code className="text-emerald-400">feat/{DEMO_TASK.key.toLowerCase()}-verify-page</code>
          </p>
          <WireButton
            primary
            label="Open GitHub — Create PR (mock)"
            href="/prototype/karzalay/member/demo-task/complete"
          />
        </WireZone>
        <WireZone id="WF-SH-M2" title="Your open PRs">
          <ul className="space-y-2">
            {MEMBER_SHIP.map((pr) => (
              <li key={pr.title} className="rounded border border-zinc-700 p-3 text-sm">
                <p className="text-white">{pr.title}</p>
                <p className="text-xs text-zinc-500">
                  {pr.status} · CI {pr.ci} · {pr.reviews} review(s)
                </p>
              </li>
            ))}
          </ul>
        </WireZone>
        <WireButton primary label="PR opened (mock) → Step 4" href="/prototype/karzalay/member/demo-task/complete" />
        <WireButton label="← My work" href="/prototype/karzalay/member/work" />
      </div>
    </KarzalayMemberShell>
  );
}
