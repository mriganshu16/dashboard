import { cn } from "@/lib/utils";

export function StatTile({
  label,
  value,
  suffix,
  hint,
  accent = "default",
}: {
  label: string;
  value: string | number;
  suffix?: string;
  hint?: string;
  accent?: "default" | "emerald" | "amber" | "blue";
}) {
  const accents = {
    default: "border-zinc-800 bg-zinc-900/50",
    emerald: "border-emerald-500/30 bg-emerald-500/5",
    amber: "border-amber-500/30 bg-amber-500/5",
    blue: "border-blue-500/30 bg-blue-500/5",
  };
  return (
    <div className={cn("rounded-xl border p-4", accents[accent])}>
      <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">{label}</p>
      <p className="mt-2 text-2xl font-bold text-white">
        {value}
        {suffix && (
          <span className="ml-1 text-sm font-normal text-zinc-500">{suffix}</span>
        )}
      </p>
      {hint && <p className="mt-1 text-xs text-zinc-500">{hint}</p>}
    </div>
  );
}
