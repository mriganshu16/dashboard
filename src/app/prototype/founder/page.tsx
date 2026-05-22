import Link from "next/link";
import {
  AlertTriangle,
  ExternalLink,
  ShieldCheck,
  Zap,
  Users,
  GitBranch,
  Kanban,
} from "lucide-react";
import { PrototypeShell } from "@/components/prototype/prototype-shell";
import { StatTile } from "@/components/prototype/stat-tile";
import { SectionCard } from "@/components/prototype/section-card";
import { PresenceGrid } from "@/components/prototype/presence-grid";
import { StandupStatusBadge } from "@/components/prototype/standup-status-badge";
import {
  MOCK_STATS,
  MOCK_TEAM,
  MOCK_ALERTS,
  MOCK_INTEGRATIONS,
  MOCK_PRS,
  MOCK_FOUNDER,
  MOCK_STARTUP,
  MOCK_FOUNDER_REPORTS,
} from "@/lib/prototype/mock-data";

export default function FounderPrototypePage() {
  return (
    <PrototypeShell badge="Founder view">
      <div className="space-y-6">
        <header>
          <p className="text-sm text-emerald-400">Floor — team control tower</p>
          <h1 className="text-2xl font-bold text-white md:text-3xl">
            Good morning, {MOCK_FOUNDER.name.split(" ")[0]}
          </h1>
          <p className="mt-1 text-zinc-500">
            {MOCK_STARTUP.name} · Standup window closes {MOCK_STARTUP.standupDeadline}{" "}
            {MOCK_STARTUP.timezone}
          </p>
        </header>

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
          <StatTile
            label="At desk"
            value={`${MOCK_STATS.presenceOnline}/${MOCK_STATS.presenceTotal}`}
            hint="Discord working channels"
            accent="emerald"
          />
          <StatTile
            label="Standups today"
            value={`${MOCK_STATS.standupPercent}%`}
            hint="Team submitted on time"
            accent="emerald"
          />
          <StatTile label="Open PRs" value={MOCK_STATS.openPrs} accent="blue" />
          <StatTile label="Open issues" value={MOCK_STATS.openIssues} />
          <StatTile
            label="Sprint health"
            value={`${MOCK_STATS.sprintHealth}%`}
            accent="amber"
          />
        </div>

        <div className="grid gap-6 xl:grid-cols-3">
          <div className="space-y-6 xl:col-span-2">
            <SectionCard
              title="Alerts"
              description="What needs your attention right now"
              action={
                <span className="text-xs text-zinc-500">3 active</span>
              }
            >
              <ul className="space-y-2">
                {MOCK_ALERTS.map((a) => (
                  <li
                    key={a.id}
                    className="flex gap-3 rounded-lg border border-zinc-800 bg-zinc-950/50 px-4 py-3 text-sm"
                  >
                    <AlertTriangle
                      className={`h-4 w-4 shrink-0 ${
                        a.severity === "high"
                          ? "text-red-400"
                          : a.severity === "medium"
                            ? "text-amber-400"
                            : "text-zinc-500"
                      }`}
                    />
                    <span className="text-zinc-300">{a.text}</span>
                  </li>
                ))}
              </ul>
            </SectionCard>

            <SectionCard
              title="Office floor"
              description="Live presence from Discord voice channels"
            >
              <PresenceGrid
                members={MOCK_TEAM.map((m) => ({
                  name: m.name,
                  status: m.status,
                  channel: m.channel,
                  role: m.role,
                }))}
              />
            </SectionCard>

            <SectionCard
              title="Today's standups"
              description="Team board — blockers highlighted"
            >
              <div className="space-y-3">
                {MOCK_TEAM.map((m) => (
                  <div
                    key={m.id}
                    className="rounded-lg border border-zinc-800 bg-zinc-950/40 p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="font-medium text-white">{m.name}</p>
                        <p className="text-xs text-zinc-500">{m.role}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <StandupStatusBadge status={m.standupStatus} />
                        <span className="text-xs text-zinc-500">
                          Score {m.workScore}
                        </span>
                      </div>
                    </div>
                    {m.blockers && (
                      <p className="mt-2 text-sm text-red-300/90">
                        Blocker: {m.blockers}
                      </p>
                    )}
                    {m.today && (
                      <p className="mt-2 text-sm text-zinc-400">
                        <span className="text-zinc-500">Today:</span> {m.today}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </SectionCard>
          </div>

          <div className="space-y-6">
            <SectionCard title="Integrations" description="Wrapper health">
              <ul className="space-y-2">
                {MOCK_INTEGRATIONS.map((i) => (
                  <li
                    key={i.name}
                    className="flex items-center justify-between rounded-lg border border-zinc-800 px-3 py-2 text-sm"
                  >
                    <span className="text-zinc-300">{i.name}</span>
                    <span
                      className={
                        i.health === "healthy"
                          ? "text-emerald-400"
                          : "text-amber-400"
                      }
                    >
                      {i.health}
                    </span>
                  </li>
                ))}
              </ul>
            </SectionCard>

            <SectionCard
              title="Team work scores"
              description="Rolling 30-day composite"
            >
              <ul className="space-y-2">
                {[...MOCK_TEAM]
                  .sort((a, b) => b.workScore - a.workScore)
                  .map((m) => (
                    <li key={m.id} className="flex items-center gap-3">
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-zinc-800">
                        <div
                          className="h-full rounded-full bg-emerald-500"
                          style={{ width: `${m.workScore}%` }}
                        />
                      </div>
                      <span className="w-24 truncate text-xs text-zinc-400">
                        {m.name.split(" ")[0]}
                      </span>
                      <span className="w-8 text-right text-xs font-medium text-white">
                        {m.workScore}
                      </span>
                    </li>
                  ))}
              </ul>
            </SectionCard>

            <SectionCard
              title="Verification reports"
              description="Issued for HR / clients"
              action={
                <Link
                  href="/prototype/verify/wr_demo_7f3a9c"
                  className="text-xs text-blue-400 hover:underline"
                >
                  Sample link
                </Link>
              }
            >
              <ul className="space-y-2">
                {MOCK_FOUNDER_REPORTS.map((r) => (
                  <li
                    key={r.reportId}
                    className="rounded-lg border border-zinc-800 p-3 text-sm"
                  >
                    <p className="font-medium text-white">{r.member}</p>
                    <p className="text-xs text-zinc-500">
                      Score {r.score} · expires {r.expires}
                    </p>
                    <Link
                      href={`/prototype/verify/${r.reportId}`}
                      className="mt-1 inline-flex items-center gap-1 text-xs text-blue-400"
                    >
                      <ShieldCheck className="h-3 w-3" />
                      /verify/{r.reportId}
                    </Link>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className="mt-3 w-full rounded-lg border border-dashed border-zinc-700 py-2 text-xs text-zinc-500 hover:border-zinc-600 hover:text-zinc-400"
              >
                + Issue report for member (mock)
              </button>
            </SectionCard>

            <SectionCard title="Shipping pulse" description="Open PRs across repos">
              <ul className="space-y-2">
                {MOCK_PRS.slice(0, 3).map((pr) => (
                  <li key={pr.id} className="text-sm">
                    <p className="font-medium text-zinc-200">{pr.title}</p>
                    <p className="text-xs text-zinc-500">
                      {pr.repo} · {pr.author}
                    </p>
                  </li>
                ))}
              </ul>
            </SectionCard>
          </div>
        </div>

        <SectionCard
          title="Quick actions"
          description="Founder never leaves the hub — deep links when needed"
        >
          <div className="flex flex-wrap gap-2">
            {[
              { icon: Users, label: "Nudge missed standups" },
              { icon: Kanban, label: "Open Jira board" },
              { icon: GitBranch, label: "PR queue" },
              { icon: ShieldCheck, label: "Export team report" },
              { icon: ExternalLink, label: "Office policy" },
            ].map((a) => (
              <button
                key={a.label}
                type="button"
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800/50 px-4 py-2 text-sm text-zinc-300 hover:bg-zinc-800"
              >
                <a.icon className="h-4 w-4 text-emerald-400" />
                {a.label}
              </button>
            ))}
          </div>
        </SectionCard>

        <p className="text-center text-xs text-zinc-600">
          <Zap className="mr-1 inline h-3 w-3" />
          Prototype only — buttons are non-functional except navigation links
        </p>
      </div>
    </PrototypeShell>
  );
}
