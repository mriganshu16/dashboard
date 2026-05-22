import { auth } from "@/lib/auth";
import { getActiveStartupContext } from "@/lib/session";
import { getStartupDashboardData } from "@/lib/dashboard-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default async function TasksPage() {
  const session = await auth();
  const ctx = await getActiveStartupContext(session!.user!.id);
  const data = await getStartupDashboardData(ctx!.startupId, session!.user!.id);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Tasks (Jira)</h1>
          <p className="text-zinc-500">Wrapper view — deep edits open in Jira</p>
        </div>
        <Button asChild>
          <Link href="/api/integrations/jira/connect">Connect Jira</Link>
        </Button>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {data.jira.board.map((col) => (
          <Card key={col.status}>
            <CardHeader>
              <CardTitle className="text-base">{col.status}</CardTitle>
              <Badge variant="secondary">{col.items.length}</Badge>
            </CardHeader>
            <CardContent className="space-y-2">
              {col.items.map((issue) => (
                <a
                  key={issue.key}
                  href={issue.url}
                  target="_blank"
                  rel="noreferrer"
                  className="block rounded-lg border border-zinc-100 p-3 text-sm hover:bg-zinc-50"
                >
                  <p className="font-medium">{issue.key}</p>
                  <p className="text-zinc-600">{issue.summary}</p>
                </a>
              ))}
            </CardContent>
          </Card>
        ))}
        {data.jira.board.length === 0 && (
          <p className="text-zinc-500">No issues — connect Jira Cloud to sync.</p>
        )}
      </div>
    </div>
  );
}
