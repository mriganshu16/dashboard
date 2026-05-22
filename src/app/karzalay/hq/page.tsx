import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { getKarzalayStartup, getAllAssignments } from "@/lib/karzalay";
import { prisma } from "@/lib/db";

export default async function KarzalayHQPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const startup = await getKarzalayStartup();
  if (!startup) redirect("/karzalay");

  const member = await prisma.startupMember.findUnique({
    where: { startupId_userId: { startupId: startup.id, userId: session.user.id } },
  });
  if (!member || (member.role !== "OWNER" && session.user.platformRole !== "PLATFORM_ADMIN")) {
    redirect("/karzalay/me");
  }

  const assignments = await getAllAssignments(startup.id);
  const builders = await prisma.startupMember.findMany({
    where: { startupId: startup.id, role: "MEMBER" },
    include: { user: true },
  });

  const byUser = builders.map((b) => {
    const userTasks = assignments.filter((a) => a.assigneeId === b.userId);
    const done = userTasks.filter((t) => t.status === "DONE").length;
    return { user: b.user, done, total: userTasks.length };
  });

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <header className="border-b border-zinc-800 px-6 py-4">
        <div className="mx-auto flex max-w-4xl items-center justify-between">
          <div>
            <Link href="/karzalay" className="text-sm text-amber-400">
              Karzalay
            </Link>
            <h1 className="text-xl font-bold">Founder HQ</h1>
            <p className="text-sm text-zinc-500">Assign & monitor the build sprint</p>
          </div>
          <span className="text-sm text-zinc-400">founder@karzalay.io</span>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-8 space-y-8">
        <section className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-5">
          <h2 className="font-semibold text-amber-200">You are the founder here</h2>
          <p className="mt-2 text-sm text-zinc-400">
            Auto (AI founder) assigned {assignments.length} build tasks. Builder uses /dashboard daily
            for standups + /karzalay/me for sprint. Re-seed:{" "}
            <code className="text-xs">KARZALAY_BUILDER_EMAIL=them@mail.com npm run db:seed-karzalay</code>
          </p>
        </section>

        <section>
          <h2 className="mb-3 font-semibold">Builder progress</h2>
          <ul className="space-y-2">
            {byUser.map(({ user, done, total }) => (
              <li
                key={user.id}
                className="flex items-center justify-between rounded-lg border border-zinc-800 px-4 py-3"
              >
                <span>
                  {user.name} <span className="text-zinc-500">({user.email})</span>
                </span>
                <span className="text-emerald-400">
                  {done}/{total} done
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="mb-3 font-semibold">All assigned tasks</h2>
          <div className="max-h-96 overflow-y-auto space-y-2 text-sm">
            {assignments.map((a) => (
              <div
                key={a.id}
                className="flex justify-between rounded border border-zinc-800 px-3 py-2"
              >
                <span>
                  D{a.dayNumber} · {a.title}
                  <span className="text-zinc-500"> → {a.assignee.name}</span>
                </span>
                <span className={a.status === "DONE" ? "text-emerald-400" : "text-zinc-500"}>
                  {a.status}
                </span>
              </div>
            ))}
          </div>
        </section>

        <div className="flex gap-3 text-sm">
          <Link href="/dashboard/settings" className="text-blue-400 hover:underline">
            Team integrations (real OAuth)
          </Link>
          <Link href="/prototype/karzalay/founder" className="text-zinc-500 hover:underline">
            Founder wireframe
          </Link>
        </div>
      </main>
    </div>
  );
}
