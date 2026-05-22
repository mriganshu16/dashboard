"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  ClipboardList,
  MessageSquare,
  UserPlus,
  Building2,
  FileCheck,
  Map,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { KARZALAY, FOUNDER_COMPANY } from "@/lib/prototype/karzalay-mock";

const nav = [
  { href: "/prototype/karzalay/founder", label: "Home", icon: LayoutDashboard, exact: true },
  { href: "/prototype/karzalay/founder/team", label: "Team", icon: Users },
  { href: "/prototype/karzalay/founder/work", label: "Work", icon: ClipboardList },
  { href: "/prototype/karzalay/founder/standups", label: "Standups", icon: MessageSquare },
  { href: "/prototype/karzalay/founder/hiring", label: "Hiring", icon: UserPlus },
  { href: "/prototype/karzalay/founder/office", label: "Office", icon: Building2 },
  { href: "/prototype/karzalay/founder/reports", label: "Reports", icon: FileCheck },
];

export function KarzalayFounderShell({
  children,
  pageTitle,
}: {
  children: React.ReactNode;
  pageTitle?: string;
}) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen bg-[#111318] text-zinc-100">
      <aside className="flex w-56 shrink-0 flex-col border-r border-dashed border-zinc-700 bg-[#0d0f12]">
        <div className="border-b border-dashed border-zinc-700 p-4">
          <p className="font-bold text-amber-400">{KARZALAY.cityName}</p>
          <p className="text-xs text-zinc-500">{FOUNDER_COMPANY.name}</p>
          <span className="mt-2 inline-block rounded border border-amber-500/40 px-2 py-0.5 text-[10px] text-amber-200">
            {FOUNDER_COMPANY.tierLabel}
          </span>
        </div>
        <nav className="flex-1 space-y-0.5 p-2">
          {nav.map((item) => {
            const active = item.exact
              ? pathname === item.href
              : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-2 rounded-md px-3 py-2 text-sm",
                  active
                    ? "bg-amber-500/15 text-amber-100"
                    : "text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200",
                )}
              >
                <item.icon className="h-4 w-4 shrink-0" />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="border-t border-dashed border-zinc-700 p-3">
          <Link
            href="/prototype/karzalay/map"
            className="flex items-center gap-2 text-xs text-zinc-500 hover:text-zinc-300"
          >
            <Map className="h-3 w-3" />
            Click map (all routes)
          </Link>
        </div>
      </aside>

      <div className="flex flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-dashed border-zinc-700 px-6 py-3">
          <div>
            <p className="text-xs uppercase tracking-wider text-zinc-500">
              Founder dashboard · wireframe
            </p>
            {pageTitle && (
              <h1 className="text-lg font-semibold text-white">{pageTitle}</h1>
            )}
          </div>
          <div className="flex items-center gap-2 text-sm text-zinc-400">
            <span className="hidden sm:inline">{FOUNDER_COMPANY.name}</span>
            <span className="rounded-full bg-zinc-800 px-3 py-1 text-xs">Priya · Founder</span>
          </div>
        </header>
        <main className="flex-1 overflow-auto p-6">{children}</main>
      </div>
    </div>
  );
}
