import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { getKarzalayMembership, getAssignmentsForUser } from "@/lib/karzalay";
import { TaskBoard } from "@/components/karzalay/task-board";
import { prisma } from "@/lib/db";
import { IntegrationType } from "@/lib/enums";
import { getOAuthConfigStatus } from "@/lib/integrations/oauth-config";
import { OAuthSetupBanner } from "@/components/settings/oauth-setup-banner";

function connectHref(
  provider: "github" | "jira" | "discord",
  startupId: string,
): string {
  const returnTo = encodeURIComponent("/karzalay/me");
  const q = `startupId=${startupId}&returnTo=${returnTo}`;
  return `/api/integrations/${provider}/connect?${q}`;
}

export default async function KarzalayMePage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/karzalay/join");

  const membership = await getKarzalayMembership(session.user.id);
  if (!membership) redirect("/karzalay/join");

  const tasks = await getAssignmentsForUser(session.user.id, membership.startup.id);
  const done = tasks.filter((t) => t.status === "DONE").length;
  const integrations = membership.startup.integrations;

  const connected = (t: string) =>
    integrations.some((i) => i.type === t && i.status === "CONNECTED");

  const oauth = getOAuthConfigStatus();
  const startupId = membership.startup.id;

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <header className="border-b border-zinc-800 px-6 py-4">
        <div className="mx-auto flex max-w-3xl items-center justify-between">
          <div>
            <Link href="/karzalay" className="text-sm text-amber-400">
              Karzalay
            </Link>
            <h1 className="text-xl font-bold">Your build sprint</h1>
            <p className="text-sm text-zinc-500">
              {session.user.name} · {done}/{tasks.length} tasks done
            </p>
          </div>
          <Link
            href="/dashboard"
            className="rounded-lg border border-zinc-700 px-3 py-2 text-sm hover:bg-zinc-900"
          >
            Open product desk →
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-8">
        <section className="mb-8 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-5">
          <h2 className="font-semibold text-emerald-300">
            Auto (AI founder) assigned your build sprint
          </h2>
          <p className="mt-2 text-sm text-zinc-400">
            Ship the dashboard on your domain, use the office daily (standups on{" "}
            <Link href="/dashboard" className="text-emerald-400 underline">
              /dashboard
            </Link>
            ), fix UX pain as you go. Deploy:{" "}
            <code className="text-emerald-400">docs/DEPLOY_PRODUCTION.md</code>
          </p>
        </section>

        <div className="mb-6 [&_.rounded-xl]:border-zinc-700 [&_.rounded-xl]:bg-amber-950/40 [&_.rounded-xl]:text-amber-100">
          <OAuthSetupBanner />
        </div>

        <section className="mb-8 grid gap-3 sm:grid-cols-3">
          <IntegrationCard
            name="GitHub"
            ok={connected(IntegrationType.GITHUB)}
            configured={oauth.github}
            href={connectHref("github", startupId)}
          />
          <IntegrationCard
            name="Jira"
            ok={connected(IntegrationType.JIRA)}
            configured={oauth.jira}
            href={connectHref("jira", startupId)}
          />
          <IntegrationCard
            name="Discord"
            ok={connected(IntegrationType.DISCORD)}
            configured={oauth.discord}
            href={connectHref("discord", startupId)}
          />
        </section>

        <TaskBoard tasks={tasks} />
      </main>
    </div>
  );
}

function IntegrationCard({
  name,
  ok,
  configured,
  href,
}: {
  name: string;
  ok: boolean;
  configured: boolean;
  href: string;
}) {
  return (
    <div className="rounded-lg border border-zinc-800 p-4 text-center">
      <p className="text-sm font-medium">{name}</p>
      <p className={`mt-1 text-xs ${ok ? "text-emerald-400" : "text-zinc-500"}`}>
        {ok ? "Connected" : "Not connected"}
      </p>
      {!ok && configured && (
        <a href={href} className="mt-2 inline-block text-xs text-blue-400 hover:underline">
          Connect →
        </a>
      )}
      {!ok && !configured && (
        <p className="mt-2 text-xs text-amber-400">Add keys to .env first</p>
      )}
    </div>
  );
}
