import { KarzalayMemberShell } from "@/components/prototype/karzalay-member-shell";
import { WireZone, WireButton } from "@/components/prototype/wireframe-zone";

export default function MemberPresencePage() {
  return (
    <KarzalayMemberShell pageTitle="At desk — Discord presence" mode="connected">
      <div className="mx-auto max-w-xl space-y-6">
        <WireZone
          id="WF-P-M"
          title="How 'at desk' works"
          description="Join Working Room voice channel in Discord → hub shows AVAILABLE → founder sees you on floor"
        >
          <div className="rounded-lg border border-zinc-700 p-6 text-center">
            <p className="text-sm text-zinc-500">Your status</p>
            <p className="mt-2 text-2xl font-bold text-emerald-400">AVAILABLE</p>
            <p className="mt-1 text-xs text-zinc-500">Working Room · synced from Discord</p>
          </div>
          <p className="mt-4 text-sm text-zinc-400">
            You don&apos;t toggle status in the hub — join voice in Discord. Optional: open Discord app link below.
          </p>
          <WireButton label="Open Discord server (mock)" href="/prototype/karzalay/member/desk" />
        </WireZone>
        <WireButton label="← Desk" href="/prototype/karzalay/member/desk" />
      </div>
    </KarzalayMemberShell>
  );
}
