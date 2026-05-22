import Link from "next/link";
import { Crown, User, ShieldCheck, ArrowRight } from "lucide-react";
import { PrototypeShell } from "@/components/prototype/prototype-shell";
import { SectionCard } from "@/components/prototype/section-card";

export default function PrototypeIndexPage() {
  return (
    <PrototypeShell>
    <div className="space-y-8">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-bold text-white">Touch & feel prototype</h1>
        <p className="mt-3 text-zinc-400 leading-relaxed">
          Everything here is <strong className="text-zinc-200">hardcoded mock data</strong>.
          Use this to iterate on layout and copy before we wire real APIs, auth, and signed
          work reports. Switch between views using the nav above.
        </p>
      </div>

      <Link
        href="/prototype/karzalay"
        className="mb-6 flex items-center justify-between rounded-xl border-2 border-amber-500/50 bg-amber-500/10 p-5 transition hover:bg-amber-500/15"
      >
        <div>
          <p className="font-semibold text-amber-100">Karzalay founder wireframe (start here)</p>
          <p className="text-sm text-zinc-400">
            Founder + member wireframes, demo task flow, all links clickable.
          </p>
        </div>
        <ArrowRight className="h-5 w-5 text-amber-400" />
      </Link>

      <p className="mb-3 text-xs uppercase tracking-wide text-zinc-600">Older dense prototypes</p>
      <div className="grid gap-4 md:grid-cols-3">
        <Link
          href="/prototype/founder"
          className="group rounded-xl border border-zinc-800 bg-gradient-to-br from-amber-500/10 to-zinc-900/80 p-6 transition hover:border-amber-500/40"
        >
          <Crown className="h-8 w-8 text-amber-400" />
          <h2 className="mt-4 text-lg font-semibold text-white">Founder dashboard</h2>
          <p className="mt-2 text-sm text-zinc-500">
            Team compliance, alerts, office floor, verification reports for HR, integration health.
          </p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm text-amber-400 group-hover:gap-2 transition-all">
            Open <ArrowRight className="h-4 w-4" />
          </span>
        </Link>

        <Link
          href="/prototype/member"
          className="group rounded-xl border border-zinc-800 bg-gradient-to-br from-emerald-500/10 to-zinc-900/80 p-6 transition hover:border-emerald-500/40"
        >
          <User className="h-8 w-8 text-emerald-400" />
          <h2 className="mt-4 text-lg font-semibold text-white">Member dashboard</h2>
          <p className="mt-2 text-sm text-zinc-500">
            Personal desk, standup, My Work, ship queue, streaks, generate verification link.
          </p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm text-emerald-400 group-hover:gap-2 transition-all">
            Open <ArrowRight className="h-4 w-4" />
          </span>
        </Link>

        <Link
          href="/prototype/verify/wr_demo_7f3a9c"
          className="group rounded-xl border border-zinc-800 bg-gradient-to-br from-blue-500/10 to-zinc-900/80 p-6 transition hover:border-blue-500/40"
        >
          <ShieldCheck className="h-8 w-8 text-blue-400" />
          <h2 className="mt-4 text-lg font-semibold text-white">HR verification page</h2>
          <p className="mt-2 text-sm text-zinc-500">
            Public link employers open — signed work report, metrics, evidence, validity badge.
          </p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm text-blue-400 group-hover:gap-2 transition-all">
            Open <ArrowRight className="h-4 w-4" />
          </span>
        </Link>
      </div>

      <SectionCard
        title="How we’ll use this"
        description="Process before writing production code"
      >
        <ol className="list-decimal space-y-3 pl-5 text-sm text-zinc-400">
          <li>Click through Founder vs Member — note what feels missing or noisy.</li>
          <li>Change labels, order of sections, and metrics in the prototype files.</li>
          <li>When the flow feels right, we implement one slice at a time (standups → metrics → verify).</li>
          <li>Each slice replaces mock data with real data from the same UI components.</li>
        </ol>
        <p className="mt-4 text-xs text-zinc-600">
          Mock data lives in{" "}
          <code className="rounded bg-zinc-800 px-1 text-zinc-400">src/lib/prototype/mock-data.ts</code>
        </p>
      </SectionCard>
    </div>
    </PrototypeShell>
  );
}
