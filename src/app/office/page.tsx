import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { getUserOrganizations } from "@/lib/tenancy";
import { getTeamStandupBoard } from "@/lib/standup";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { IntegrationType, PresenceStatus } from "@/lib/enums";

export default async function OfficePage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const orgMemberships = await getUserOrganizations(session.user.id);

  const officeStats = await Promise.all(
    orgMemberships.map(async (om) => {
      const startups = await prisma.startup.findMany({
        where: { organizationId: om.organizationId },
        include: { integrations: true, members: true },
      });

      const startupMetrics = await Promise.all(
        startups.map(async (s) => {
          const board = await getTeamStandupBoard(s.id);
          const submitted = board.filter(
            (m) => m.status === "SUBMITTED" || m.status === "LATE",
          ).length;
          const presence = await prisma.presenceState.findMany({
            where: { startupId: s.id },
          });
          const online = presence.filter(
            (p) =>
              p.status === PresenceStatus.AVAILABLE ||
              p.status === PresenceStatus.IN_CALL,
          ).length;
          const integrationsConnected = s.integrations.filter(
            (i) => i.status === "CONNECTED",
          ).length;

          return {
            startup: s,
            compliance:
              board.length > 0
                ? Math.round((submitted / board.length) * 100)
                : 0,
            online,
            memberCount: s.members.length,
            integrationsConnected,
          };
        }),
      );

      return { organization: om.organization, startups: startupMetrics };
    }),
  );

  return (
    <div className="min-h-screen bg-zinc-50">
      <header className="border-b bg-white px-6 py-4">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <h1 className="text-xl font-bold">Office ecosystem</h1>
          <Button variant="outline" asChild>
            <Link href="/dashboard">Back to startup</Link>
          </Button>
        </div>
      </header>
      <main className="mx-auto max-w-6xl space-y-8 p-6">
        <p className="text-zinc-600">
          Directory of startups, standup compliance, and integration health across your office.
        </p>
        {officeStats.map(({ organization, startups }) => (
          <section key={organization.id} className="space-y-4">
            <h2 className="text-lg font-semibold">{organization.name}</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {startups.map(({ startup, compliance, online, memberCount, integrationsConnected }) => (
                <Card key={startup.id}>
                  <CardHeader>
                    <CardTitle>{startup.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="success">{compliance}% standups</Badge>
                      <Badge variant="secondary">{online} at desk</Badge>
                      <Badge variant="outline">{memberCount} members</Badge>
                      <Badge variant="outline">
                        {integrationsConnected}/3 integrations
                      </Badge>
                    </div>
                    <div className="flex gap-2 text-xs">
                      {(["DISCORD", "GITHUB", "JIRA"] as IntegrationType[]).map((t) => {
                        const conn = startup.integrations.find((i) => i.type === t);
                        return (
                          <span
                            key={t}
                            className={
                              conn?.status === "CONNECTED"
                                ? "text-emerald-600"
                                : "text-zinc-400"
                            }
                          >
                            {t}
                          </span>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        ))}
        {officeStats.length === 0 && (
          <p className="text-zinc-500">No organizations found.</p>
        )}
        <Card>
          <CardHeader>
            <CardTitle>Onboarding wizard</CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="list-decimal space-y-2 pl-5 text-sm text-zinc-700">
              <li>Connect Discord (bot + voice channels)</li>
              <li>Connect GitHub and add repos</li>
              <li>Connect Jira Cloud</li>
              <li>Set standup submit-by time</li>
            </ol>
            <Button className="mt-4" asChild>
              <Link href="/onboarding">Start onboarding</Link>
            </Button>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
