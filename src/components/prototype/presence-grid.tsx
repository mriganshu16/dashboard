import { cn } from "@/lib/utils";

const statusStyles: Record<string, string> = {
  AVAILABLE: "bg-emerald-500 ring-emerald-500/30",
  IN_CALL: "bg-blue-500 ring-blue-500/30",
  AWAY: "bg-amber-500 ring-amber-500/30",
  OFFLINE: "bg-zinc-600 ring-zinc-600/30",
};

export function PresenceGrid({
  members,
}: {
  members: Array<{
    name: string;
    status: string;
    channel: string | null;
    role?: string;
  }>;
}) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
      {members.map((m) => (
        <div
          key={m.name}
          className="flex flex-col items-center rounded-xl border border-zinc-800 bg-zinc-950/60 p-4 transition hover:border-zinc-700"
        >
          <div
            className={cn(
              "flex h-14 w-14 items-center justify-center rounded-full text-lg font-bold text-white ring-4",
              statusStyles[m.status] ?? statusStyles.OFFLINE,
            )}
          >
            {m.name.charAt(0)}
          </div>
          <p className="mt-3 text-center text-sm font-medium text-white">{m.name}</p>
          {m.role && (
            <p className="text-xs text-zinc-500">{m.role}</p>
          )}
          <p className="mt-1 text-xs capitalize text-zinc-400">
            {m.status.replace("_", " ").toLowerCase()}
          </p>
          {m.channel && (
            <p className="mt-0.5 text-center text-[10px] text-zinc-500">{m.channel}</p>
          )}
        </div>
      ))}
    </div>
  );
}
