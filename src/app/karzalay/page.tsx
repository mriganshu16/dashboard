import Link from "next/link";
import { auth } from "@/lib/auth";
import { getKarzalayMembership } from "@/lib/karzalay";

export default async function KarzalayLandingPage() {
  const session = await auth();
  const membership = session?.user?.id
    ? await getKarzalayMembership(session.user.id)
    : null;

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <header className="mx-auto flex max-w-4xl items-center justify-between px-6 py-8">
        <span className="text-2xl font-bold text-amber-400">Karzalay</span>
        <div className="flex gap-3 text-sm">
          {membership ? (
            <>
              <Link href="/karzalay/me" className="text-emerald-400 hover:underline">
                My sprint
              </Link>
              {membership.member.role === "OWNER" && (
                <Link href="/karzalay/hq" className="text-amber-400 hover:underline">
                  Founder HQ
                </Link>
              )}
            </>
          ) : (
            <>
              <Link href="/login" className="text-zinc-400 hover:text-white">
                Sign in
              </Link>
              <Link
                href="/karzalay/join"
                className="rounded-lg bg-emerald-600 px-4 py-2 font-medium text-white"
              >
                Join build team
              </Link>
            </>
          )}
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 pb-20">
        <h1 className="text-4xl font-bold leading-tight">
          The simulated city where startups work for real.
        </h1>
        <p className="mt-6 text-lg text-zinc-400 leading-relaxed">
          Karzalay HQ uses this product first. You were hired to build the dashboards
          everyone else will use — with <strong className="text-zinc-200">real GitHub, Jira, and Discord</strong>,
          day-by-day tasks from the founder, and verification links for HR.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <Link
            href="/karzalay/join"
            className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-6 hover:bg-emerald-500/15"
          >
            <p className="font-semibold text-emerald-300">I&apos;m the builder (you)</p>
            <p className="mt-2 text-sm text-zinc-400">
              Join with invite code → get 4-day sprint assigned → experience product firsthand
            </p>
          </Link>
          <Link
            href="/karzalay/hq"
            className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-6 hover:bg-amber-500/15"
          >
            <p className="font-semibold text-amber-300">Founder (Auto — AI)</p>
            <p className="mt-2 text-sm text-zinc-400">
              founder@karzalay.io — assigns sprint tasks, reviews standups on HQ
            </p>
          </Link>
        </div>

        <p className="mt-8 text-sm text-zinc-500">
          Deploy guide: <code className="text-zinc-400">docs/DEPLOY_PRODUCTION.md</code> · Daily office:{" "}
          <Link href="/dashboard" className="text-emerald-500 hover:underline">
            /dashboard
          </Link>
        </p>
      </main>
    </div>
  );
}
