import { KarzalayFounderShell } from "@/components/prototype/karzalay-founder-shell";
import { WireZone, WireButton } from "@/components/prototype/wireframe-zone";
import {
  FOUNDER,
  FOUNDER_COMPANY,
  FOUNDER_KPIS,
  FOUNDER_TODAY,
  FOUNDER_TEAM_SNAPSHOT,
} from "@/lib/prototype/karzalay-mock";

export default function KarzalayFounderHomePage() {
  return (
    <KarzalayFounderShell pageTitle="Home — when founder first lands">
      <div className="mx-auto max-w-4xl space-y-6">
        {/* WF-00 */}
        <WireZone
          id="WF-00"
          title="Welcome strip"
          description="First thing after login. Company name, tier, today's date. No clutter."
        >
          <p className="text-xl font-semibold text-white">
            Good morning, {FOUNDER.name.split(" ")[0]}
          </p>
          <p className="mt-1 text-sm text-zinc-400">
            {FOUNDER_COMPANY.name} is live in Karzalay · {FOUNDER_COMPANY.tierLabel}
          </p>
          <p className="mt-2 text-xs text-zinc-500">
            Idea: {FOUNDER_COMPANY.ideaPitch} · Standup closes{" "}
            {FOUNDER_COMPANY.standupWindow}
          </p>
        </WireZone>

        {/* WF-01 — only 3 KPIs */}
        <div className="grid gap-4 sm:grid-cols-3">
          <WireZone
            id="WF-01a"
            title={FOUNDER_KPIS.teamOnline.label}
            href="/prototype/karzalay/founder/team"
          >
            <p className="text-3xl font-bold text-white">{FOUNDER_KPIS.teamOnline.value}</p>
          </WireZone>
          <WireZone
            id="WF-01b"
            title={FOUNDER_KPIS.workInFlight.label}
            href="/prototype/karzalay/founder/work"
          >
            <p className="text-3xl font-bold text-white">{FOUNDER_KPIS.workInFlight.value}</p>
          </WireZone>
          <WireZone
            id="WF-01c"
            title={FOUNDER_KPIS.needsAttention.label}
            description="Roll-up of alerts — not a long list on Home"
          >
            <p className="text-3xl font-bold text-amber-400">
              {FOUNDER_KPIS.needsAttention.value}
            </p>
          </WireZone>
        </div>

        {/* WF-02 — primary actions */}
        <WireZone
          id="WF-02"
          title="Primary actions (founder responsibilities)"
          description="The three jobs a founder does most days. Everything else is in the sidebar."
        >
          <div className="flex flex-wrap gap-3">
            <WireButton
              primary
              label="Assign work"
              href="/prototype/karzalay/founder/work"
            />
            <WireButton label="View team" href="/prototype/karzalay/founder/team" />
            <WireButton label="Hiring" href="/prototype/karzalay/founder/hiring" />
          </div>
          <ul className="mt-4 space-y-1 text-xs text-zinc-500">
            <li>· Assign work → pick task, assign to person OR to a lead (lead distributes)</li>
            <li>· View team → who is online, standup status, roles</li>
            <li>· Hiring → post role, review applicants (Growth tier+)</li>
          </ul>
        </WireZone>

        {/* WF-03 — today only */}
        <WireZone id="WF-03" title="Today — max 2–3 items" href="/prototype/karzalay/founder/standups">
          <ul className="space-y-2">
            {FOUNDER_TODAY.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between rounded border border-zinc-700 bg-zinc-950/50 px-3 py-2 text-sm"
              >
                <span className="text-zinc-300">{item.text}</span>
                <span className="text-xs text-amber-400">{item.action} →</span>
              </li>
            ))}
          </ul>
        </WireZone>

        {/* WF-04 — team snapshot */}
        <WireZone
          id="WF-04"
          title="Team snapshot"
          description="Peek at the floor — full detail on Team page"
          href="/prototype/karzalay/founder/team"
        >
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {FOUNDER_TEAM_SNAPSHOT.map((m) => (
              <div
                key={m.name}
                className="rounded border border-zinc-700 p-3 text-center text-sm"
              >
                <div className="mx-auto mb-2 h-10 w-10 rounded-full bg-zinc-700" />
                <p className="font-medium text-white">{m.name}</p>
                <p className="text-xs text-zinc-500">{m.role}</p>
                <p className="mt-1 text-[10px] capitalize text-zinc-400">
                  {m.status} · standup {m.standup}
                </p>
              </div>
            ))}
          </div>
        </WireZone>

        <p className="border-t border-dashed border-zinc-800 pt-4 text-center text-xs text-zinc-600">
          Sidebar pages (Team, Work, Hiring…) are wireframe stubs — click to see each zone.
          <br />
          <a href="/prototype/karzalay/map" className="text-amber-500/80 hover:underline">
            Full click map →
          </a>
        </p>
      </div>
    </KarzalayFounderShell>
  );
}
