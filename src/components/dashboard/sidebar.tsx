"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Building2,
  LayoutDashboard,
  MessageSquare,
  GitBranch,
  Kanban,
  Users,
  Settings,
  Radio,
} from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { href: "/dashboard", label: "Home", icon: LayoutDashboard },
  { href: "/dashboard/standups", label: "Standups", icon: MessageSquare },
  { href: "/dashboard/presence", label: "Office Floor", icon: Radio },
  { href: "/dashboard/tasks", label: "Tasks", icon: Kanban },
  { href: "/dashboard/code", label: "Code", icon: GitBranch },
  { href: "/dashboard/team", label: "Team", icon: Users },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

export function Sidebar({
  startupName,
  orgName,
  isKarzalayHq = false,
}: {
  startupName: string;
  orgName: string;
  isKarzalayHq?: boolean;
}) {
  const pathname = usePathname();

  return (
    <aside className="flex w-64 flex-col border-r border-zinc-200 bg-zinc-50">
      <div className="border-b border-zinc-200 p-4">
        <div className="flex items-center gap-2 text-sm text-zinc-500">
          <Building2 className="h-4 w-4" />
          {orgName}
        </div>
        <p className="mt-1 font-semibold text-zinc-900">{startupName}</p>
      </div>
      <nav className="flex-1 space-y-1 p-3">
        {isKarzalayHq && (
          <Link
            href="/karzalay/me"
            className={cn(
              "mb-2 flex items-center gap-3 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-800",
              pathname.startsWith("/karzalay/me") && "ring-2 ring-emerald-400",
            )}
          >
            <LayoutDashboard className="h-4 w-4" />
            Founder sprint
          </Link>
        )}
        {links.map((link) => {
          const active =
            pathname === link.href ||
            (link.href !== "/dashboard" && pathname.startsWith(link.href));
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                active
                  ? "bg-white text-zinc-900 shadow-sm"
                  : "text-zinc-600 hover:bg-white/60 hover:text-zinc-900",
              )}
            >
              <link.icon className="h-4 w-4" />
              {link.label}
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-zinc-200 p-3">
        <Link
          href="/office"
          className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-zinc-600 hover:bg-white/60"
        >
          <Building2 className="h-4 w-4" />
          Office overview
        </Link>
      </div>
    </aside>
  );
}
