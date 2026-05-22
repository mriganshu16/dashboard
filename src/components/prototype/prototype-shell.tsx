"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Building2, Crown, User, ShieldCheck, Home } from "lucide-react";
import { cn } from "@/lib/utils";
import { MOCK_STARTUP } from "@/lib/prototype/mock-data";

const views = [
  { href: "/prototype", label: "Overview", icon: Home },
  { href: "/prototype/founder", label: "Founder", icon: Crown },
  { href: "/prototype/member", label: "Member", icon: User },
  { href: "/prototype/verify/wr_demo_7f3a9c", label: "HR Verify", icon: ShieldCheck },
];

export function PrototypeShell({
  children,
  badge,
}: {
  children: React.ReactNode;
  badge?: string;
}) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[#0c0f14] text-zinc-100">
      <div className="border-b border-zinc-800 bg-[#0c0f14]/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-4 py-3 md:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-400">
              <Building2 className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-emerald-400/90">
                UI Prototype — hardcoded
              </p>
              <p className="text-sm font-semibold text-white">
                {MOCK_STARTUP.name} · {MOCK_STARTUP.org}
              </p>
            </div>
          </div>
          {badge && (
            <span className="rounded-full border border-amber-500/40 bg-amber-500/10 px-3 py-1 text-xs text-amber-200">
              {badge}
            </span>
          )}
        </div>
        <nav className="mx-auto flex max-w-[1400px] gap-1 overflow-x-auto px-4 pb-3 md:px-6">
          {views.map((v) => {
            const active =
              pathname === v.href ||
              (v.href !== "/prototype" && pathname.startsWith(v.href));
            return (
              <Link
                key={v.href}
                href={v.href}
                className={cn(
                  "flex items-center gap-2 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-white/10 text-white"
                    : "text-zinc-400 hover:bg-white/5 hover:text-zinc-200",
                )}
              >
                <v.icon className="h-4 w-4" />
                {v.label}
              </Link>
            );
          })}
        </nav>
      </div>
      <div className="mx-auto max-w-[1400px] px-4 py-6 md:px-6 md:py-8">{children}</div>
    </div>
  );
}
