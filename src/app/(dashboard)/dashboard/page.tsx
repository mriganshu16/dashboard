import Link from "next/link";
import { auth } from "@/lib/auth";
import { getActiveStartupContext } from "@/lib/session";
import { getStartupDashboardData } from "@/lib/dashboard-data";
import { HeaderStats, IntegrationBadge } from "@/components/dashboard/header-stats";
import { StandupForm } from "@/components/standup/standup-form";
import { TeamStandupBoard } from "@/components/standup/team-board";
import { OfficeFloor } from "@/components/presence/office-floor";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { IntegrationType } from "@/lib/enums";
import { KarzalayHQBanner } from "@/components/dashboard/karzalay-hq-banner";
import { isKarzalayStartupSlug } from "@/lib/karzalay";
import { getAssignmentsForUser } from "@/lib/karzalay";
import { KARZALAY_PRODUCTION_SPRINT } from "@/lib/karzalay-sprint";

export default async function DashboardPage() {
  const session = await auth();
  const ctx = await getActiveStartupContext(session!.user!.id);
  const data = await getStartupDashboardData(ctx!.startupId, session!.user!.id);

  const connected = (type: IntegrationType) =>
    data.integrations.some((i) => i.type === type && i.status === "CONNECTED");

  const canSubmit =
    data.submission.status === "DRAFT" ||
    data.submission.status === "LATE";

  const isKarzalay = isKarzalayStartupSlug(ctx!.startup.slug);
  let sprintDone = 0;
  let sprintTotal = KARZALAY_PRODUCTION_SPRINT.length;
  if (isKarzalay) {
    const tasks = await getAssignmentsForUser(session!.user!.id, ctx!.startupId);
    sprintTotal = tasks.length || sprintTotal;
    sprintDone = tasks.filter((t) => t.status === "DONE").length;
  }

  const standupSubmitted = data.submission.status === "SUBMITTED";

  return (
    <div className="space-y-6">
      {isKarzalay && (
        <KarzalayHQBanner
          doneCount={sprintDone}
          totalCount={sprintTotal}
          standupSubmitted={standupSubmitted}
        />
      )}

      <div>
        <h1 className="text-2xl font-bold text-zinc-900">
          {isKarzalay ? "Karzalay HQ — Office" : "Startup dashboard"}
        </h1>
        <p className="text-zinc-500">Your virtual office control tower</p>
      </div>

      <HeaderStats {...data.stats} />

      <div className="flex flex-wrap gap-2">
        <IntegrationBadge name="Discord" connected={connected(IntegrationType.DISCORD)} />
        <IntegrationBadge name="GitHub" connected={connected(IntegrationType.GITHUB)} />
        <IntegrationBadge name="Jira" connected={connected(IntegrationType.JIRA)} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <StandupForm
          submission={data.submission}
          canSubmit={canSubmit}
        />
        <TeamStandupBoard members={data.teamBoard} />
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Office floor preview</CardTitle>
          <Button variant="outline" size="sm" asChild>
            <Link href="/dashboard/presence">View all</Link>
          </Button>
        </CardHeader>
        <CardContent>
          <OfficeFloor
            members={data.presence.map((p) => ({
              user: p.user,
              status: p.status,
              channelName: p.channelName,
            }))}
          />
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Open PRs</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/dashboard/code">Code hub</Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-2">
            {data.github.prs.slice(0, 5).map((pr) => (
              <a
                key={pr.id}
                href={pr.url}
                target="_blank"
                rel="noreferrer"
                className="block text-sm text-blue-600 hover:underline"
              >
                {pr.title}
              </a>
            ))}
            {data.github.prs.length === 0 && (
              <p className="text-sm text-zinc-500">Connect GitHub to see PRs</p>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>My work</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/dashboard/tasks">Tasks</Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-2">
            {data.jira.issues.slice(0, 5).map((issue) => (
              <a
                key={issue.key}
                href={issue.url}
                target="_blank"
                rel="noreferrer"
                className="block text-sm text-blue-600 hover:underline"
              >
                {issue.key}: {issue.summary}
              </a>
            ))}
            {data.jira.issues.length === 0 && (
              <p className="text-sm text-zinc-500">Connect Jira to see issues</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
