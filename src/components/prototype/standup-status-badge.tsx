import { cn } from "@/lib/utils";

const styles: Record<string, string> = {
  SUBMITTED: "bg-emerald-500/20 text-emerald-300 border-emerald-500/40",
  LATE: "bg-amber-500/20 text-amber-300 border-amber-500/40",
  MISSED: "bg-red-500/20 text-red-300 border-red-500/40",
  DRAFT: "bg-zinc-500/20 text-zinc-400 border-zinc-500/40",
};

export function StandupStatusBadge({ status }: { status: string }) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full border px-2 py-0.5 text-xs font-medium",
        styles[status] ?? styles.DRAFT,
      )}
    >
      {status}
    </span>
  );
}
