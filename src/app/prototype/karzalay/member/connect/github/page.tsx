import { KarzalayMemberShell } from "@/components/prototype/karzalay-member-shell";
import { WireZone, WireButton } from "@/components/prototype/wireframe-zone";

export default function ConnectGithubPage() {
  return (
    <KarzalayMemberShell pageTitle="Connect GitHub" mode="landing">
      <div className="mx-auto max-w-md space-y-6">
        <WireZone id="WF-C-G" title="Mock OAuth" description="Real app: GitHub OAuth → startup repos visible on Ship">
          <WireButton primary label="Authorize (mock success)" href="/prototype/karzalay/member/connect" />
        </WireZone>
      </div>
    </KarzalayMemberShell>
  );
}
