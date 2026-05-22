import { auth } from "@/lib/auth";
import { getActiveStartupContext } from "@/lib/session";
import { getStartupDashboardData } from "@/lib/dashboard-data";
import { StandupForm } from "@/components/standup/standup-form";
import { TeamStandupBoard } from "@/components/standup/team-board";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function StandupsPage() {
  const session = await auth();
  const ctx = await getActiveStartupContext(session!.user!.id);
  const data = await getStartupDashboardData(ctx!.startupId, session!.user!.id);
  const config = ctx!.startup.standupConfig;

  const canSubmit =
    data.submission.status === "DRAFT" || data.submission.status === "LATE";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Standups</h1>
        <p className="text-zinc-500">
          Submit by {config?.submitByHour ?? 10}:
          {String(config?.submitByMinute ?? 30).padStart(2, "0")}{" "}
          {config?.timezone ?? "UTC"} ({config?.graceMinutes ?? 15}m grace)
        </p>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <StandupForm submission={data.submission} canSubmit={canSubmit} />
        <TeamStandupBoard members={data.teamBoard} />
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Standup history</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-zinc-500">
            Historical standups are stored per member per day. Use the team board for today&apos;s updates.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
