import { KarzalayMemberShell } from "@/components/prototype/karzalay-member-shell";
import { WireZone, WireButton } from "@/components/prototype/wireframe-zone";

export default function MemberProofPage() {
  return (
    <KarzalayMemberShell pageTitle="Proof of work" mode="connected">
      <div className="mx-auto max-w-xl space-y-6">
        <WireZone
          id="WF-PR-M"
          title="Your Work Report"
          description="After demo task + real work — generate link for external HR"
        >
          <p className="text-sm text-zinc-400">
            Includes standup %, GitHub streak, Jira completions — cryptographically signed.
          </p>
          <WireButton
            primary
            label="Preview verify page (HR view)"
            href="/prototype/verify/wr_demo_7f3a9c"
          />
        </WireZone>
        <WireButton label="← Desk" href="/prototype/karzalay/member/desk" />
      </div>
    </KarzalayMemberShell>
  );
}
