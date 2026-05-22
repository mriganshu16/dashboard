import { auth } from "@/lib/auth";
import { getActiveStartupContext } from "@/lib/session";
import { getStartupDashboardData } from "@/lib/dashboard-data";
import { TeamStandupBoard } from "@/components/standup/team-board";
import { OfficeFloor } from "@/components/presence/office-floor";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default async function TeamPage() {
  const session = await auth();
  const ctx = await getActiveStartupContext(session!.user!.id);
  const data = await getStartupDashboardData(ctx!.startupId, session!.user!.id);

  const members = await import("@/lib/db").then(({ prisma }) =>
    prisma.startupMember.findMany({
      where: { startupId: ctx!.startupId },
      include: { user: true },
    }),
  );

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Team</h1>
      <Card>
        <CardHeader>
          <CardTitle>Members</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {members.map((m) => (
            <div key={m.id} className="flex items-center justify-between rounded-lg border p-3">
              <div>
                <p className="font-medium">{m.user.name}</p>
                <p className="text-sm text-zinc-500">{m.user.email}</p>
              </div>
              <Badge variant="outline">{m.role}</Badge>
            </div>
          ))}
        </CardContent>
      </Card>
      <TeamStandupBoard members={data.teamBoard} />
      <OfficeFloor
        members={data.presence.map((p) => ({
          user: p.user,
          status: p.status,
          channelName: p.channelName,
        }))}
      />
    </div>
  );
}
