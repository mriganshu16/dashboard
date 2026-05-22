import Link from "next/link";
import { cn } from "@/lib/utils";

/** Wireframe box — dashed border + zone label for design review */
export function WireZone({
  id,
  title,
  description,
  href,
  children,
  className,
  cols,
}: {
  id: string;
  title: string;
  description?: string;
  href?: string;
  children: React.ReactNode;
  className?: string;
  cols?: 1 | 2 | 3;
}) {
  const inner = (
    <div
      className={cn(
        "relative rounded-lg border-2 border-dashed border-zinc-600 bg-zinc-900/30 p-4",
        href && "cursor-pointer transition hover:border-amber-500/60 hover:bg-zinc-900/50",
        className,
      )}
    >
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <span className="rounded bg-amber-500/20 px-2 py-0.5 font-mono text-xs text-amber-300">
          {id}
        </span>
        <span className="text-sm font-semibold text-white">{title}</span>
        {href && (
          <span className="text-xs text-amber-400/80">→ click goes to mock page</span>
        )}
      </div>
      {description && (
        <p className="mb-3 text-xs text-zinc-500">{description}</p>
      )}
      {children}
    </div>
  );

  if (href) {
    return <Link href={href}>{inner}</Link>;
  }
  return inner;
}

export function WireButton({
  label,
  href,
  primary,
}: {
  label: string;
  href?: string;
  primary?: boolean;
}) {
  const cls = cn(
    "inline-flex items-center justify-center rounded-md border px-4 py-2 text-sm font-medium",
    primary
      ? "border-amber-500/50 bg-amber-500/20 text-amber-100"
      : "border-zinc-600 bg-zinc-800 text-zinc-300",
  );
  if (href) {
    return (
      <Link href={href} className={cls}>
        {label}
      </Link>
    );
  }
  return (
    <button type="button" className={cls}>
      {label}
    </button>
  );
}
