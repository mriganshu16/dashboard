import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

export function HeaderStats({
  presenceCount,
  standupPercent,
  openPrs,
  openIssues,
}: {
  presenceCount: number;
  standupPercent: number;
  openPrs: number;
  openIssues: number;
}) {
  const stats = [
    { label: "At desk", value: presenceCount, suffix: "online" },
    { label: "Standups", value: `${standupPercent}%`, suffix: "submitted" },
    { label: "Open PRs", value: openPrs },
    { label: "Open issues", value: openIssues },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {stats.map((s) => (
        <Card key={s.label}>
          <CardContent className="p-4">
            <p className="text-xs text-zinc-500">{s.label}</p>
            <p className="mt-1 text-2xl font-bold text-zinc-900">
              {s.value}
              {s.suffix && (
                <span className="ml-1 text-sm font-normal text-zinc-500">
                  {s.suffix}
                </span>
              )}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export function IntegrationBadge({
  name,
  connected,
}: {
  name: string;
  connected: boolean;
}) {
  return (
    <Badge variant={connected ? "success" : "outline"}>
      {name} {connected ? "connected" : "not connected"}
    </Badge>
  );
}
