import Link from "next/link";
import { auth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  MessageSquare,
  GitBranch,
  Kanban,
  Radio,
  Building2,
} from "lucide-react";

export default async function HomePage() {
  const session = await auth();

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-2 font-semibold">
          <Building2 className="h-6 w-6 text-amber-400" />
          <span className="text-amber-400">Karzalay</span>
          <span className="text-zinc-500 font-normal">Virtual Office</span>
        </div>
        <div className="flex gap-3">
          {session ? (
            <>
              <Button variant="ghost" className="text-white hover:bg-white/10" asChild>
                <Link href="/karzalay/me">My sprint</Link>
              </Button>
              <Button asChild>
                <Link href="/dashboard">Open office</Link>
              </Button>
            </>
          ) : (
            <>
              <Button variant="ghost" className="text-white hover:bg-white/10" asChild>
                <Link href="/login">Sign in</Link>
              </Button>
              <Button asChild>
                <Link href="/karzalay/join">Join Karzalay HQ</Link>
              </Button>
            </>
          )}
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 pb-24 pt-16">
        <h1 className="max-w-3xl text-5xl font-bold leading-tight tracking-tight">
          Karzalay — one dashboard for your whole remote office.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-zinc-400">
          Standups, Jira, GitHub, and Discord presence in one place. Karzalay HQ
          dogfoods the product first — then hosted startups join the city.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Button size="lg" asChild>
            <Link href={session ? "/dashboard" : "/karzalay/join"}>
              {session ? "Go to office" : "Join Karzalay HQ"}
            </Link>
          </Button>
          <Button size="lg" variant="outline" className="border-zinc-600 text-white" asChild>
            <Link href="/prototype">UI prototype (touch & feel)</Link>
          </Button>
          <Button size="lg" variant="outline" className="border-zinc-600 text-white" asChild>
            <Link href="/office">Office overview</Link>
          </Button>
        </div>

        <div className="mt-20 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: MessageSquare,
              title: "Standups",
              desc: "Yesterday, today, blockers — enforced submit window.",
            },
            {
              icon: Kanban,
              title: "Jira wrapper",
              desc: "My work and Kanban without leaving the office.",
            },
            {
              icon: GitBranch,
              title: "GitHub wrapper",
              desc: "PRs, reviews, and shipping pulse.",
            },
            {
              icon: Radio,
              title: "Discord presence",
              desc: "At desk = in your working voice channel.",
            },
          ].map((f) => (
            <Card key={f.title} className="border-zinc-800 bg-zinc-900">
              <CardContent className="p-6">
                <f.icon className="mb-3 h-8 w-8 text-emerald-400" />
                <h3 className="font-semibold text-white">{f.title}</h3>
                <p className="mt-2 text-sm text-zinc-400">{f.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
