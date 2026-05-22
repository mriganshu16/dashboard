import Link from "next/link";
import { KarzalayMemberShell } from "@/components/prototype/karzalay-member-shell";
import { WireZone, WireButton } from "@/components/prototype/wireframe-zone";
import { MEMBER_ONBOARDING } from "@/lib/prototype/karzalay-mock";

export default function MemberConnectHubPage() {
  return (
    <KarzalayMemberShell pageTitle="Connect integrations" mode="landing">
      <div className="mx-auto max-w-xl space-y-6">
        <WireZone id="WF-C0" title="One-time setup" description="Click each — mock OAuth success → return here">
          <ul className="space-y-2">
            {MEMBER_ONBOARDING.map((item) => (
              <li key={item.id}>
                <Link
                  href={item.href}
                  className="block rounded-lg border border-zinc-700 px-4 py-3 text-sm hover:border-emerald-500/40"
                >
                  <span className="text-white">{item.label}</span>
                  <span className="float-right text-emerald-400">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </WireZone>
        <WireButton
          primary
          label="All done — go to Desk (simulated)"
          href="/prototype/karzalay/member/desk"
        />
        <WireButton label="← Welcome" href="/prototype/karzalay/member" />
      </div>
    </KarzalayMemberShell>
  );
}
