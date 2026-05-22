import Link from "next/link";
import { ArrowRight, Building2 } from "lucide-react";
import { KARZALAY, TIERS } from "@/lib/prototype/karzalay-mock";

export default function KarzalayIntroPage() {
  return (
    <div className="min-h-screen bg-[#111318] text-zinc-100">
      <div className="mx-auto max-w-3xl px-6 py-12">
        <p className="text-sm text-amber-400">{KARZALAY.cityName}</p>
        <h1 className="mt-2 text-3xl font-bold">
          Founder dashboard — wireframe only
        </h1>
        <p className="mt-4 text-zinc-400 leading-relaxed">
          We&apos;re designing one screen at a time. This flow covers: idea submission →
          Karzalay approval → founder lands on <strong className="text-zinc-200">Home</strong> →
          sidebar takes them deeper. Member dashboard comes next.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/prototype/karzalay/founder"
            className="inline-flex items-center gap-2 rounded-lg bg-amber-500/20 px-6 py-3 font-medium text-amber-100 ring-1 ring-amber-500/40 hover:bg-amber-500/30"
          >
            Founder Home
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/prototype/karzalay/member"
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-500/20 px-6 py-3 font-medium text-emerald-100 ring-1 ring-emerald-500/40 hover:bg-emerald-500/30"
          >
            Member Welcome
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/prototype/karzalay/member/desk"
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 px-6 py-3 text-sm text-zinc-300 hover:bg-zinc-800"
          >
            Member Desk (connected)
          </Link>
          <Link
            href="/prototype/karzalay/member/demo-task"
            className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/40 px-6 py-3 text-sm text-emerald-400 hover:bg-emerald-500/10"
          >
            Demo task flow
          </Link>
        </div>

        <section className="mt-12">
          <h2 className="text-lg font-semibold">Hosting tiers (context)</h2>
          <div className="mt-4 space-y-4">
            {TIERS.map((t) => (
              <div
                key={t.id}
                className="rounded-lg border border-dashed border-zinc-700 p-4"
              >
                <div className="flex justify-between">
                  <span className="font-medium">{t.name}</span>
                  <span className="text-sm text-zinc-500">{t.price}</span>
                </div>
                <p className="mt-1 text-xs text-zinc-500">{t.requirement}</p>
                <ul className="mt-2 list-inside list-disc text-sm text-zinc-400">
                  {t.includes.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <p className="mt-8 text-xs text-zinc-600">
          <Building2 className="mr-1 inline h-3 w-3" />
          Old dense prototype still at /prototype/founder — use Karzalay flow instead
        </p>
      </div>
    </div>
  );
}
