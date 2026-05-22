"use client";

import { useRouter } from "next/navigation";

type Task = {
  id: string;
  dayNumber: number;
  orderIndex: number;
  title: string;
  description: string;
  taskType: string;
  status: string;
  docPath: string | null;
};

export function TaskBoard({ tasks }: { tasks: Task[] }) {
  const router = useRouter();
  const days = [...new Set(tasks.map((t) => t.dayNumber))].sort((a, b) => a - b);

  async function setStatus(id: string, status: string) {
    await fetch(`/api/karzalay/assignments/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    router.refresh();
  }

  return (
    <div className="space-y-8">
      {days.map((day) => (
        <section key={day}>
          <h2 className="mb-3 text-lg font-semibold text-amber-400">Day {day}</h2>
          <ul className="space-y-3">
            {tasks
              .filter((t) => t.dayNumber === day)
              .map((t) => (
                <li
                  key={t.id}
                  className={`rounded-xl border p-4 ${
                    t.status === "DONE"
                      ? "border-emerald-500/30 bg-emerald-500/5"
                      : "border-zinc-800 bg-zinc-900/50"
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <span className="text-xs uppercase text-zinc-500">{t.taskType}</span>
                      <p className="font-medium text-white">{t.title}</p>
                      <p className="mt-1 text-sm text-zinc-400">{t.description}</p>
                    </div>
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs ${
                        t.status === "DONE"
                          ? "bg-emerald-500/20 text-emerald-300"
                          : t.status === "IN_PROGRESS"
                            ? "bg-amber-500/20 text-amber-300"
                            : "bg-zinc-700 text-zinc-400"
                      }`}
                    >
                      {t.status}
                    </span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {t.status !== "DONE" && (
                      <>
                        <button
                          type="button"
                          onClick={() => setStatus(t.id, "IN_PROGRESS")}
                          className="rounded-md border border-zinc-600 px-3 py-1 text-xs hover:bg-zinc-800"
                        >
                          Start
                        </button>
                        <button
                          type="button"
                          onClick={() => setStatus(t.id, "DONE")}
                          className="rounded-md bg-emerald-600 px-3 py-1 text-xs hover:bg-emerald-500"
                        >
                          Mark done
                        </button>
                      </>
                    )}
                    {t.docPath && (
                      <span className="text-xs text-zinc-500">Doc: {t.docPath}</span>
                    )}
                  </div>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
