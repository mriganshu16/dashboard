import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { cookies } from "next/headers";

const STARTUP_COOKIE = "vo_startup_id";

export async function getSessionUser() {
  const session = await auth();
  if (!session?.user?.id) return null;
  return session.user;
}

export async function getActiveStartupId(userId: string): Promise<string | null> {
  const cookieStore = await cookies();
  const fromCookie = cookieStore.get(STARTUP_COOKIE)?.value;
  if (fromCookie) {
    const access = await prisma.startupMember.findUnique({
      where: { startupId_userId: { startupId: fromCookie, userId } },
    });
    if (access) return fromCookie;
  }
  const first = await prisma.startupMember.findFirst({
    where: { userId },
    orderBy: { createdAt: "asc" },
  });
  return first?.startupId ?? null;
}

export async function getActiveStartupContext(userId: string) {
  const startupId = await getActiveStartupId(userId);
  if (!startupId) return null;

  const membership = await prisma.startupMember.findUnique({
    where: { startupId_userId: { startupId, userId } },
    include: {
      startup: {
        include: {
          organization: true,
          standupConfig: true,
          integrations: true,
          discordConfig: true,
        },
      },
    },
  });
  if (!membership) return null;
  return {
    startupId,
    role: membership.role,
    startup: membership.startup,
    organization: membership.startup.organization,
  };
}

export { STARTUP_COOKIE };
