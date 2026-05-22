import Link from "next/link";
import { auth } from "@/lib/auth";
import { getActiveStartupContext } from "@/lib/session";
import { getStartupDashboardData } from "@/lib/dashboard-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default async function CodePage() {
  const session = await auth();
  const ctx = await getActiveStartupContext(session!.user!.id);
  const data = await getStartupDashboardData(ctx!.startupId, session!.user!.id);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Code (GitHub)</h1>
          <p className="text-zinc-500">PR queue and review load</p>
        </div>
        <Button asChild>
          <Link href="/api/integrations/github/connect">Connect GitHub</Link>
        </Button>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Open PRs</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {data.github.prs.map((pr) => (
              <a
                key={pr.id}
                href={pr.url}
                target="_blank"
                rel="noreferrer"
                className="block rounded-lg border p-3 hover:bg-zinc-50"
              >
                <p className="font-medium">{pr.title}</p>
                <p className="text-xs text-zinc-500">
                  {pr.repo} · {pr.author}
                </p>
              </a>
            ))}
            {data.github.prs.length === 0 && (
              <p className="text-sm text-zinc-500">No open PRs tracked yet.</p>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Reviews needed</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {data.github.reviews.map((pr) => (
              <a
                key={pr.id}
                href={pr.url}
                target="_blank"
                rel="noreferrer"
                className="block rounded-lg border p-3 hover:bg-zinc-50"
              >
                <p className="font-medium">{pr.title}</p>
                <p className="text-xs text-zinc-500">{pr.repo}</p>
              </a>
            ))}
            {data.github.reviews.length === 0 && (
              <p className="text-sm text-zinc-500">No pending reviews.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
