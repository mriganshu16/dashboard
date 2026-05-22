import { auth } from "@/lib/auth";
import { getActiveStartupContext } from "@/lib/session";
import { getStartupDashboardData } from "@/lib/dashboard-data";
import { OfficeFloor } from "@/components/presence/office-floor";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function PresencePage() {
  const session = await auth();
  const ctx = await getActiveStartupContext(session!.user!.id);
  const data = await getStartupDashboardData(ctx!.startupId, session!.user!.id);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Office floor</h1>
        <p className="text-zinc-500">
          Presence is derived from Discord voice channels when connected. Green = at desk.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Team presence</CardTitle>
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
    </div>
  );
}
