import { KarzalayMemberShell } from "@/components/prototype/karzalay-member-shell";
import { WireZone, WireButton } from "@/components/prototype/wireframe-zone";

export default function ConnectJiraPage() {
  return (
    <KarzalayMemberShell pageTitle="Connect Jira" mode="landing">
      <div className="mx-auto max-w-md space-y-6">
        <WireZone id="WF-C-J" title="Mock OAuth" description="Real app: Atlassian 3LO → your assigned issues on My work">
          <WireButton primary label="Authorize (mock success)" href="/prototype/karzalay/member/connect" />
        </WireZone>
      </div>
    </KarzalayMemberShell>
  );
}
