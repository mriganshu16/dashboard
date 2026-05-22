import { KarzalayMemberShell } from "@/components/prototype/karzalay-member-shell";
import { WireZone, WireButton } from "@/components/prototype/wireframe-zone";

export default function ConnectDiscordPage() {
  return (
    <KarzalayMemberShell pageTitle="Connect Discord" mode="landing">
      <div className="mx-auto max-w-md space-y-6">
        <WireZone id="WF-C-D" title="Mock OAuth" description="Real app: Discord OAuth → link account">
          <p className="text-sm text-zinc-400">Authorize Virtual Office to read your user id and guild voice state.</p>
          <WireButton primary label="Authorize (mock success)" href="/prototype/karzalay/member/connect" />
        </WireZone>
      </div>
    </KarzalayMemberShell>
  );
}
