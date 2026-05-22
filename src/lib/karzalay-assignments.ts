import { prisma } from "@/lib/db";
import { KARZALAY_PRODUCTION_SPRINT } from "@/lib/karzalay-sprint";

export async function seedSprintTasksForUser(
  startupId: string,
  assigneeId: string,
  assignerId: string,
  replaceExisting = false,
) {
  const existing = await prisma.workAssignment.count({
    where: { startupId, assigneeId },
  });
  if (existing > 0 && !replaceExisting) return;

  if (replaceExisting || existing > 0) {
    await prisma.workAssignment.deleteMany({
      where: { startupId, assigneeId },
    });
  }

  for (const t of KARZALAY_PRODUCTION_SPRINT) {
    await prisma.workAssignment.create({
      data: {
        startupId,
        assigneeId,
        assignerId,
        dayNumber: t.day,
        orderIndex: t.order,
        title: t.title,
        description: t.description,
        taskType: t.taskType,
        docPath: t.docPath,
        status: "TODO",
      },
    });
  }
}

export async function getKarzalayFounderId(): Promise<string | null> {
  const founder = await prisma.user.findUnique({
    where: { email: "founder@karzalay.io" },
  });
  return founder?.id ?? null;
}
