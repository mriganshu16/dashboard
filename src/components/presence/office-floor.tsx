import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type PresenceMember = {
  user: { id: string; name: string; image: string | null };
  status: string;
  channelName: string | null;
};

const statusColors: Record<string, string> = {
  AVAILABLE: "bg-emerald-500 ring-emerald-200",
  IN_CALL: "bg-blue-500 ring-blue-200",
  AWAY: "bg-amber-500 ring-amber-200",
  OFFLINE: "bg-zinc-300 ring-zinc-200",
};

export function OfficeFloor({ members }: { members: PresenceMember[] }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
      {members.map((m) => (
        <div
          key={m.user.id}
          className="flex flex-col items-center rounded-xl border border-zinc-200 bg-white p-4 shadow-sm transition hover:shadow-md"
        >
          <div
            className={cn(
              "flex h-16 w-16 items-center justify-center rounded-full text-xl font-bold text-white ring-4",
              statusColors[m.status] ?? statusColors.OFFLINE,
            )}
          >
            {m.user.name.charAt(0).toUpperCase()}
          </div>
          <p className="mt-3 text-sm font-medium text-zinc-900">{m.user.name}</p>
          <Badge
            variant={
              m.status === "AVAILABLE"
                ? "success"
                : m.status === "OFFLINE"
                  ? "outline"
                  : "secondary"
            }
            className="mt-1"
          >
            {m.status.replace("_", " ").toLowerCase()}
          </Badge>
          {m.channelName && (
            <p className="mt-1 text-xs text-zinc-500">{m.channelName}</p>
          )}
        </div>
      ))}
    </div>
  );
}
