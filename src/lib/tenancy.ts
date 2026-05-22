import { OrgRole, StartupRole } from "@/lib/enums";
import { prisma } from "@/lib/db";

export async function getUserStartupAccess(
  userId: string,
  startupId: string,
): Promise<{ role: string; startup: { id: string; organizationId: string; name: string; slug: string } } | null> {
  const membership = await prisma.startupMember.findUnique({
    where: { startupId_userId: { startupId, userId } },
    include: { startup: true },
  });
  if (!membership) return null;
  return {
    role: membership.role,
    startup: {
      id: membership.startup.id,
      organizationId: membership.startup.organizationId,
      name: membership.startup.name,
      slug: membership.startup.slug,
    },
  };
}

export async function getUserOrgAccess(
  userId: string,
  organizationId: string,
): Promise<string | null> {
  const membership = await prisma.organizationMember.findUnique({
    where: { organizationId_userId: { organizationId, userId } },
  });
  return membership?.role ?? null;
}

export async function requireStartupAccess(
  userId: string,
  startupId: string,
  minRole?: string,
): Promise<{ role: string; startup: { id: string; organizationId: string; name: string; slug: string } }> {
  const access = await getUserStartupAccess(userId, startupId);
  if (!access) throw new Error("FORBIDDEN");

  if (minRole) {
    const hierarchy = ["MEMBER", "LEAD", "OWNER"];
    if (hierarchy.indexOf(access.role) < hierarchy.indexOf(minRole)) {
      throw new Error("FORBIDDEN");
    }
  }
  return access;
}

export async function getUserStartups(userId: string) {
  const memberships = await prisma.startupMember.findMany({
    where: { userId },
    include: {
      startup: {
        include: {
          organization: true,
          standupConfig: true,
          integrations: true,
        },
      },
    },
  });
  return memberships.map((m) => ({
    role: m.role,
    startup: m.startup,
    organization: m.startup.organization,
  }));
}

export async function getUserOrganizations(userId: string) {
  return prisma.organizationMember.findMany({
    where: { userId },
    include: { organization: { include: { startups: true } } },
  });
}
