import { prisma } from "@/lib/db";

export const KARZALAY_STARTUP_SLUG = "karzalay-hq";

export function isKarzalayStartupSlug(slug: string): boolean {
  return slug === KARZALAY_STARTUP_SLUG;
}

export async function getKarzalayStartup() {
  return prisma.startup.findFirst({
    where: { slug: KARZALAY_STARTUP_SLUG },
    include: {
      organization: true,
      standupConfig: true,
      integrations: true,
    },
  });
}

export async function getKarzalayMembership(userId: string) {
  const startup = await getKarzalayStartup();
  if (!startup) return null;
  const member = await prisma.startupMember.findUnique({
    where: { startupId_userId: { startupId: startup.id, userId } },
    include: {
      startup: { include: { integrations: true, standupConfig: true } },
    },
  });
  if (!member) return null;
  return { startup: member.startup, member };
}

export async function getAssignmentsForUser(userId: string, startupId: string) {
  return prisma.workAssignment.findMany({
    where: { startupId, assigneeId: userId },
    orderBy: [{ dayNumber: "asc" }, { orderIndex: "asc" }],
  });
}

export async function getAllAssignments(startupId: string) {
  return prisma.workAssignment.findMany({
    where: { startupId },
    include: { assignee: { select: { id: true, name: true, email: true } } },
    orderBy: [{ dayNumber: "asc" }, { orderIndex: "asc" }],
  });
}
