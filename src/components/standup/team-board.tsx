import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type MemberRow = {
  user: { id: string; name: string; email: string };
  status: string;
  submission: {
    yesterday: string;
    today: string;
    blockers: string;
  } | null;
};

export function TeamStandupBoard({ members }: { members: MemberRow[] }) {
  const submitted = members.filter(
    (m) => m.status === "SUBMITTED" || m.status === "LATE",
  ).length;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Team standup board</CardTitle>
        <p className="text-sm text-zinc-500">
          {submitted}/{members.length} submitted today
        </p>
      </CardHeader>
      <CardContent className="space-y-3">
        {members.map((m) => {
          const variant =
            m.status === "SUBMITTED"
              ? "success"
              : m.status === "LATE"
                ? "warning"
                : m.status === "MISSED"
                  ? "danger"
                  : "secondary";
          return (
            <div
              key={m.user.id}
              className="rounded-lg border border-zinc-100 p-4"
            >
              <div className="flex items-center justify-between">
                <p className="font-medium">{m.user.name}</p>
                <Badge variant={variant}>{m.status}</Badge>
              </div>
              {m.submission?.blockers && (
                <p className="mt-2 text-sm text-red-600">
                  Blocker: {m.submission.blockers}
                </p>
              )}
              {m.submission && (
                <div className="mt-2 space-y-1 text-sm text-zinc-600">
                  <p>
                    <span className="font-medium">Yesterday:</span>{" "}
                    {m.submission.yesterday || "—"}
                  </p>
                  <p>
                    <span className="font-medium">Today:</span>{" "}
                    {m.submission.today || "—"}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
