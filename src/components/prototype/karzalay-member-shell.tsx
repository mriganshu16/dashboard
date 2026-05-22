"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  MessageSquare,
  ClipboardList,
  GitBranch,
  Radio,
  Plug,
  ShieldCheck,
  Map,
  Crown,
  CheckSquare,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { KARZALAY, FOUNDER_COMPANY, MEMBER } from "@/lib/prototype/karzalay-mock";

const navConnected = [
  { href: "/prototype/karzalay/member/desk", label: "Desk", icon: LayoutDashboard, exact: true },
  { href: "/prototype/karzalay/member/demo-task", label: "Demo task", icon: CheckSquare },
  { href: "/prototype/karzalay/member/standup", label: "Standup", icon: MessageSquare },
  { href: "/prototype/karzalay/member/work", label: "My work", icon: ClipboardList },
  { href: "/prototype/karzalay/member/ship", label: "Ship", icon: GitBranch },
  { href: "/prototype/karzalay/member/presence", label: "At desk", icon: Radio },
  { href: "/prototype/karzalay/member/proof", label: "Proof", icon: ShieldCheck },
];

const navLanding = [
  { href: "/prototype/karzalay/member", label: "Welcome", icon: LayoutDashboard, exact: true },
  { href: "/prototype/karzalay/member/connect", label: "Connect", icon: Plug },
];

export function KarzalayMemberShell({
  children,
  pageTitle,
  mode = "connected",
}: {
  children: React.ReactNode;
  pageTitle?: string;
  mode?: "landing" | "connected";
}) {
  const pathname = usePathname();
  const nav = mode === "landing" ? navLanding : navConnected;

  return (
    <div className="flex min-h-screen bg-[#0f1218] text-zinc-100">
      <aside className="flex w-56 shrink-0 flex-col border-r border-dashed border-zinc-700 bg-[#0a0c10]">
        <div className="border-b border-dashed border-zinc-700 p-4">
          <p className="font-bold text-emerald-400">{KARZALAY.cityName}</p>
          <p className="text-xs text-zinc-500">{FOUNDER_COMPANY.name}</p>
          <p className="mt-1 text-[10px] text-zinc-600">{MEMBER.layoutPreset}</p>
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
                    ? "bg-emerald-500/15 text-emerald-100"
                    : "text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200",
                )}
              >
                <item.icon className="h-4 w-4 shrink-0" />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="space-y-1 border-t border-dashed border-zinc-700 p-3">
          <Link
            href="/prototype/karzalay/member/map"
            className="flex items-center gap-2 text-xs text-zinc-500 hover:text-zinc-300"
          >
            <Map className="h-3 w-3" />
            Member click map
          </Link>
          <Link
            href="/prototype/karzalay/founder"
            className="flex items-center gap-2 text-xs text-zinc-500 hover:text-amber-400/80"
          >
            <Crown className="h-3 w-3" />
            Founder view
          </Link>
        </div>
      </aside>

      <div className="flex flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-dashed border-zinc-700 px-6 py-3">
          <div>
            <p className="text-xs uppercase tracking-wider text-zinc-500">
              Member dashboard · wireframe
            </p>
            {pageTitle && (
              <h1 className="text-lg font-semibold text-white">{pageTitle}</h1>
            )}
          </div>
          <span className="rounded-full bg-zinc-800 px-3 py-1 text-xs text-zinc-300">
            {MEMBER.name} · {MEMBER.role}
          </span>
        </header>
        <main className="flex-1 overflow-auto p-6">{children}</main>
      </div>
    </div>
  );
}
