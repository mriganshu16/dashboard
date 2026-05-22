import Link from "next/link";
import { ShieldCheck, CheckCircle2, XCircle, ExternalLink } from "lucide-react";
import { MOCK_WORK_REPORT } from "@/lib/prototype/mock-data";

export default async function VerifyPrototypePage({
  params,
}: {
  params: Promise<{ reportId: string }>;
}) {
  const { reportId } = await params;
  const report = MOCK_WORK_REPORT;
  const valid = report.signatureValid;

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900">
      <header className="border-b border-zinc-200 bg-white">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-6 w-6 text-emerald-600" />
            <span className="font-semibold">Virtual Office Verification</span>
          </div>
          <Link
            href="/prototype"
            className="text-sm text-zinc-500 hover:text-zinc-800"
          >
            ← Prototype hub
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-10">
        <div
          className={`mb-8 flex items-center gap-4 rounded-xl border p-5 ${
            valid
              ? "border-emerald-200 bg-emerald-50"
              : "border-red-200 bg-red-50"
          }`}
        >
          {valid ? (
            <CheckCircle2 className="h-10 w-10 text-emerald-600" />
          ) : (
            <XCircle className="h-10 w-10 text-red-600" />
          )}
          <div>
            <p className="text-lg font-semibold">
              {valid ? "Signature valid" : "Signature invalid"}
            </p>
            <p className="text-sm text-zinc-600">
              Report ID: <code className="text-xs">{reportId}</code>
            </p>
            <p className="mt-1 text-xs text-zinc-500">{report.signedBy}</p>
          </div>
        </div>

        <section className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
          <h1 className="text-2xl font-bold">Work Report</h1>
          <p className="mt-1 text-zinc-600">
            {report.subject.name} · {report.startup}
          </p>
          <p className="mt-2 text-sm text-zinc-500">
            Period {report.period.from} → {report.period.to} · Issued{" "}
            {new Date(report.issuedAt).toLocaleDateString()} · Expires{" "}
            {new Date(report.expiresAt).toLocaleDateString()}
          </p>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              {
                label: "Standup on-time",
                value: `${Math.round(report.claims.standupOnTimeRate * 100)}%`,
              },
              {
                label: "Standup streak",
                value: `${report.claims.standupStreakDays} days`,
              },
              {
                label: "GitHub active days",
                value: `${report.claims.githubActiveDays}`,
              },
              {
                label: "GitHub streak",
                value: `${report.claims.githubStreakDays} days`,
              },
              {
                label: "Jira completed",
                value: `${report.claims.jiraIssuesCompleted}`,
              },
              { label: "PRs merged", value: `${report.claims.prsMerged}` },
              { label: "Reviews given", value: `${report.claims.reviewsGiven}` },
              {
                label: "Work score",
                value: `${report.claims.workScore}`,
              },
            ].map((m) => (
              <div
                key={m.label}
                className="rounded-lg border border-zinc-100 bg-zinc-50 p-4"
              >
                <p className="text-xs font-medium uppercase text-zinc-500">
                  {m.label}
                </p>
                <p className="mt-1 text-xl font-bold">{m.value}</p>
              </div>
            ))}
          </div>

          <h2 className="mt-8 text-sm font-semibold uppercase tracking-wide text-zinc-500">
            Evidence (linked sources)
          </h2>
          <ul className="mt-3 space-y-2">
            {report.evidence.map((e) => (
              <li key={e.label}>
                <a
                  href={e.url}
                  className="inline-flex items-center gap-2 text-sm text-blue-600 hover:underline"
                >
                  <span className="font-medium text-zinc-500">{e.type}:</span>
                  {e.label}
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-8 rounded-lg bg-zinc-900 p-4 font-mono text-xs text-zinc-400">
            <p className="text-zinc-500">// Canonical payload (truncated mock)</p>
            <pre className="mt-2 overflow-x-auto whitespace-pre-wrap text-emerald-400/90">
              {JSON.stringify(
                {
                  v: 1,
                  reportId,
                  subject: report.subject.name,
                  claims: report.claims,
                  signature: "Ed25519:7f3a9c…mock",
                },
                null,
                2,
              )}
            </pre>
          </div>
        </section>

        <p className="mt-8 text-center text-xs text-zinc-500">
          This is a <strong>hardcoded</strong> verification page for design review.
          Production will verify signatures against /.well-known/vo-signing-key.json
        </p>

        <div className="mt-6 flex justify-center gap-4 text-sm">
          <Link href="/prototype/member" className="text-emerald-600 hover:underline">
            Member dashboard
          </Link>
          <Link href="/prototype/founder" className="text-amber-600 hover:underline">
            Founder dashboard
          </Link>
        </div>
      </main>
    </div>
  );
}
