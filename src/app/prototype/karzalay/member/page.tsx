import Link from "next/link";
import { KarzalayMemberShell } from "@/components/prototype/karzalay-member-shell";
import { WireZone, WireButton } from "@/components/prototype/wireframe-zone";
import { MEMBER, FOUNDER_COMPANY, MEMBER_ONBOARDING } from "@/lib/prototype/karzalay-mock";
import { CheckCircle2, Circle } from "lucide-react";

export default function MemberLandingPage() {
  return (
    <KarzalayMemberShell pageTitle="Welcome — first login (before integrations)" mode="landing">
      <div className="mx-auto max-w-2xl space-y-6">
        <WireZone
          id="WF-M0"
          title="Welcome, new member"
          description="You were hired into a company wing in Karzalay. Founder chose your desk layout. Integrations not done yet — hub is minimal."
        >
          <p className="text-lg text-white">Hi {MEMBER.name.split(" ")[0]}, you&apos;re in {FOUNDER_COMPANY.name}</p>
          <p className="mt-2 text-sm text-zinc-400">
            Role: {MEMBER.role} · Layout: <strong className="text-emerald-400">{MEMBER.layoutPreset}</strong> (customisable by founder later)
          </p>
        </WireZone>

        <WireZone
          id="WF-M1"
          title="Connect your office tools"
          description="Must complete before the full Desk. Each item is clickable."
        >
          <ul className="space-y-3">
            {MEMBER_ONBOARDING.map((item) => (
              <li key={item.id}>
                <Link
                  href={item.href}
                  className="flex items-center gap-3 rounded-lg border border-zinc-700 bg-zinc-950/50 p-4 transition hover:border-emerald-500/40"
                >
                  <Circle className="h-5 w-5 text-zinc-600" />
                  <div className="flex-1">
                    <p className="font-medium text-white">{item.label}</p>
                    <p className="text-xs text-zinc-500">{item.desc}</p>
                  </div>
                  <span className="text-xs text-emerald-400">Connect →</span>
                </Link>
              </li>
            ))}
          </ul>
        </WireZone>

        <WireZone
          id="WF-M2"
          title="After all 3 connected"
          description="Member never needs Jira/GitHub/Discord tabs for daily work — only deep links when needed."
        >
          <p className="text-sm text-zinc-400 mb-4">
            The full <strong className="text-white">Desk</strong> unlocks: standup, assigned work, ship PRs, at-desk presence, demo task flow.
          </p>
          <WireButton
            primary
            label="Preview Desk (all integrations done)"
            href="/prototype/karzalay/member/desk"
          />
        </WireZone>

        <p className="text-center text-xs text-zinc-600">
          Simulate completing connects:{" "}
          <Link href="/prototype/karzalay/member/connect" className="text-emerald-500 hover:underline">
            Connect hub
          </Link>{" "}
          → then Desk
        </p>
      </div>
    </KarzalayMemberShell>
  );
}
