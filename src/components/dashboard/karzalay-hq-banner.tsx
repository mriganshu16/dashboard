import Link from "next/link";

export function KarzalayHQBanner({
  doneCount,
  totalCount,
  standupSubmitted,
}: {
  doneCount: number;
  totalCount: number;
  standupSubmitted: boolean;
}) {
  return (
    <div className="rounded-xl border border-amber-200 bg-gradient-to-r from-amber-50 to-emerald-50 p-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-amber-800">
            Karzalay HQ — you&apos;re on the build team
          </p>
          <h2 className="mt-1 text-lg font-bold text-zinc-900">
            Founder assigned {totalCount} tasks to ship this dashboard
          </h2>
          <p className="mt-2 text-sm text-zinc-600">
            Use this page as your daily office (standups, GitHub, Jira). Sprint board tracks
            build-from-scratch work — fix anything annoying here first (dogfooding).
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/karzalay/me"
            className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-500"
          >
            My sprint ({doneCount}/{totalCount})
          </Link>
          {!standupSubmitted && (
            <Link
              href="/dashboard/standups"
              className="rounded-lg border border-amber-300 bg-white px-4 py-2 text-sm font-medium text-amber-900 hover:bg-amber-50"
            >
              Submit standup
            </Link>
          )}
        </div>
      </div>
      {!standupSubmitted && (
        <p className="mt-3 text-sm text-amber-800">
          Standup not submitted today — required like a real office.
        </p>
      )}
    </div>
  );
}
