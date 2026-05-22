import Link from "next/link";
import {
  ShieldCheck,
  GitBranch,
  Flame,
  CheckCircle2,
  ExternalLink,
  Copy,
} from "lucide-react";
import { PrototypeShell } from "@/components/prototype/prototype-shell";
import { StatTile } from "@/components/prototype/stat-tile";
import { SectionCard } from "@/components/prototype/section-card";
import { ContributionGraph } from "@/components/prototype/contribution-graph";
import { StandupStatusBadge } from "@/components/prototype/standup-status-badge";
import {
  MOCK_MEMBER,
  MOCK_MEMBER_STATS,
  MOCK_STARTUP,
  MOCK_MY_PRS,
  MOCK_REVIEWS_NEEDED,
  MOCK_JIRA_COLUMNS,
  MOCK_ACTIVITY,
  MOCK_GITHUB_CONTRIBUTIONS,
  MOCK_TEAM,
} from "@/lib/prototype/mock-data";

export default function MemberPrototypePage() {
  const verifyUrl = "https://virtualoffice.app/verify/wr_demo_7f3a9c";

  return (
    <PrototypeShell badge="Member view — your desk">
      <div className="space-y-6">
        <header className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm text-emerald-400">Desk — personal workstation</p>
            <h1 className="text-2xl font-bold text-white md:text-3xl">
              Hey {MOCK_MEMBER.name.split(" ")[0]}
            </h1>
            <p className="mt-1 text-zinc-500">
              {MOCK_MEMBER.role} · Submit standup by {MOCK_STARTUP.standupDeadline}
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3">
            <div className="text-right">
              <p className="text-xs text-emerald-400/80">Work score</p>
              <p className="text-2xl font-bold text-emerald-300">
                {MOCK_MEMBER_STATS.workScore}
              </p>
            </div>
            <Flame className="h-8 w-8 text-emerald-400" />
          </div>
        </header>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-6">
          <StatTile
            label="Standup streak"
            value={MOCK_MEMBER_STATS.standupStreak}
            suffix="days"
            accent="emerald"
          />
          <StatTile
            label="On-time rate"
            value={`${MOCK_MEMBER_STATS.standupOnTimeRate}%`}
            accent="emerald"
          />
          <StatTile
            label="GitHub streak"
            value={MOCK_MEMBER_STATS.githubStreak}
            suffix="days"
            accent="blue"
          />
          <StatTile label="PRs merged" value={MOCK_MEMBER_STATS.prsMergedThisMonth} suffix="30d" />
          <StatTile label="Jira done" value={MOCK_MEMBER_STATS.jiraCompleted} suffix="30d" />
          <StatTile
            label="At desk"
            value={`${MOCK_MEMBER_STATS.presenceHoursWeek}h`}
            suffix="this week"
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <SectionCard
            title="Today's standup"
            description="Yesterday · Today · Blockers"
            action={<StandupStatusBadge status="SUBMITTED" />}
          >
            <div className="space-y-3">
              <label className="block text-sm">
                <span className="text-zinc-500">Yesterday</span>
                <textarea
                  readOnly
                  className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-950 p-3 text-sm text-zinc-200"
                  rows={2}
                  defaultValue="Shipped standup deadline job"
                />
              </label>
              <label className="block text-sm">
                <span className="text-zinc-500">Today&apos;s goals</span>
                <textarea
                  readOnly
                  className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-950 p-3 text-sm text-zinc-200"
                  rows={2}
                  defaultValue="Discord presence bot + verify page"
                />
              </label>
              <label className="block text-sm">
                <span className="text-zinc-500">Blockers</span>
                <textarea
                  readOnly
                  className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-950 p-3 text-sm text-zinc-200"
                  rows={2}
                  defaultValue="Waiting on Discord privileged intents"
                />
              </label>
              <div className="flex gap-2">
                <button
                  type="button"
                  className="rounded-lg bg-zinc-800 px-4 py-2 text-sm text-zinc-400"
                >
                  Edit (mock)
                </button>
                <button
                  type="button"
                  className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white"
                >
                  Submitted ✓
                </button>
              </div>
            </div>
          </SectionCard>

          <SectionCard
            title="Proof of work"
            description="Cryptographically signed report for HR / clients"
            action={
              <Link
                href="/prototype/verify/wr_demo_7f3a9c"
                className="inline-flex items-center gap-1 text-xs text-blue-400 hover:underline"
              >
                Preview <ExternalLink className="h-3 w-3" />
              </Link>
            }
          >
            <div className="rounded-lg border border-blue-500/30 bg-blue-500/5 p-4">
              <div className="flex items-start gap-3">
                <ShieldCheck className="h-6 w-6 shrink-0 text-blue-400" />
                <div>
                  <p className="font-medium text-white">Work Report · Apr 2026</p>
                  <p className="mt-1 text-xs text-zinc-500">
                    Signed by Virtual Office · Ed25519 · expires Aug 1, 2026
                  </p>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2 rounded-lg bg-zinc-950 px-3 py-2 text-xs text-zinc-400">
                <code className="flex-1 truncate">{verifyUrl}</code>
                <button type="button" className="text-emerald-400" aria-label="Copy">
                  <Copy className="h-4 w-4" />
                </button>
              </div>
              <button
                type="button"
                className="mt-3 w-full rounded-lg bg-blue-600 py-2.5 text-sm font-medium text-white hover:bg-blue-500"
              >
                Generate new report (mock)
              </button>
            </div>
            <ul className="mt-4 space-y-1 text-xs text-zinc-500">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-3 w-3 text-emerald-500" />
                Includes standup %, GitHub streak, Jira completions
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-3 w-3 text-emerald-500" />
                Verifier does not need an account
              </li>
            </ul>
          </SectionCard>
        </div>

        <SectionCard title="GitHub activity" description="Contribution-style streak (mock)">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm text-zinc-400">
                <span className="font-semibold text-white">
                  {MOCK_MEMBER_STATS.githubActiveDays}
                </span>{" "}
                active days in last 30
              </p>
              <p className="mt-1 text-xs text-zinc-600">
                Pushes go to GitHub — hub tracks and attests
              </p>
            </div>
            <ContributionGraph data={MOCK_GITHUB_CONTRIBUTIONS} />
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div>
              <p className="mb-2 text-xs font-medium uppercase text-zinc-500">My PRs</p>
              <ul className="space-y-2">
                {MOCK_MY_PRS.map((pr) => (
                  <li
                    key={pr.id}
                    className="rounded-lg border border-zinc-800 p-3 text-sm hover:border-zinc-700"
                  >
                    <p className="font-medium text-zinc-200">{pr.title}</p>
                    <p className="text-xs text-zinc-500">
                      {pr.repo} · CI {pr.ci}
                    </p>
                    <button
                      type="button"
                      className="mt-2 text-xs text-blue-400"
                    >
                      Open in GitHub →
                    </button>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className="mt-2 w-full rounded-lg border border-dashed border-zinc-700 py-2 text-xs text-zinc-500"
              >
                + Create PR from Jira ACME-42 (mock)
              </button>
            </div>
            <div>
              <p className="mb-2 text-xs font-medium uppercase text-zinc-500">
                Reviews needed
              </p>
              <ul className="space-y-2">
                {MOCK_REVIEWS_NEEDED.map((pr) => (
                  <li
                    key={pr.id}
                    className="rounded-lg border border-zinc-800 p-3 text-sm"
                  >
                    <p className="font-medium text-zinc-200">{pr.title}</p>
                    <p className="text-xs text-zinc-500">by {pr.author}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </SectionCard>

        <SectionCard
          title="My work"
          description="Jira wrapper — transitions without leaving"
        >
          <div className="flex gap-3 overflow-x-auto pb-2">
            {MOCK_JIRA_COLUMNS.map((col) => (
              <div
                key={col.status}
                className="min-w-[200px] flex-1 rounded-lg border border-zinc-800 bg-zinc-950/50"
              >
                <p className="border-b border-zinc-800 px-3 py-2 text-xs font-medium text-zinc-400">
                  {col.status} ({col.items.length})
                </p>
                <ul className="space-y-2 p-2">
                  {col.items.map((issue) => (
                    <li
                      key={issue.key}
                      className="rounded-lg border border-zinc-800 bg-zinc-900 p-3 text-sm"
                    >
                      <p className="font-mono text-xs text-emerald-400">{issue.key}</p>
                      <p className="mt-1 text-zinc-200">{issue.summary}</p>
                      <div className="mt-2 flex gap-1">
                        <button
                          type="button"
                          className="rounded bg-zinc-800 px-2 py-0.5 text-[10px] text-zinc-400"
                        >
                          Move →
                        </button>
                        <button
                          type="button"
                          className="rounded bg-zinc-800 px-2 py-0.5 text-[10px] text-zinc-400"
                        >
                          Jira ↗
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </SectionCard>

        <div className="grid gap-6 lg:grid-cols-2">
          <SectionCard title="Activity timeline" description="Your office day">
            <ul className="space-y-3">
              {MOCK_ACTIVITY.map((a, i) => (
                <li key={i} className="flex gap-3 text-sm">
                  <span className="w-28 shrink-0 text-xs text-zinc-600">{a.at}</span>
                  <span className="text-zinc-400">{a.text}</span>
                </li>
              ))}
            </ul>
          </SectionCard>

          <SectionCard title="Team pulse" description="Who&apos;s in today">
            <ul className="space-y-2">
              {MOCK_TEAM.slice(0, 4).map((m) => (
                <li
                  key={m.id}
                  className="flex items-center justify-between text-sm"
                >
                  <span className="text-zinc-300">{m.name}</span>
                  <StandupStatusBadge status={m.standupStatus} />
                </li>
              ))}
            </ul>
            <Link
              href="/prototype/founder"
              className="mt-3 inline-flex items-center gap-1 text-xs text-emerald-400"
            >
              <GitBranch className="h-3 w-3" />
              Switch to founder view
            </Link>
          </SectionCard>
        </div>
      </div>
    </PrototypeShell>
  );
}
