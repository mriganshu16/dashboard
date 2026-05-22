import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { getActiveStartupId } from "@/lib/session";
import { requireStartupAccess } from "@/lib/tenancy";

const schema = z.object({
  repos: z.array(
    z.object({
      repoId: z.string(),
      fullName: z.string(),
    }),
  ),
});

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const startupId = await getActiveStartupId(session.user.id);
  if (!startupId) {
    return NextResponse.json({ error: "No startup" }, { status: 400 });
  }
  await requireStartupAccess(session.user.id, startupId, "LEAD");
  const body = schema.parse(await req.json());

  for (const repo of body.repos) {
    await prisma.githubRepo.upsert({
      where: { startupId_repoId: { startupId, repoId: repo.repoId } },
      create: { startupId, repoId: repo.repoId, fullName: repo.fullName },
      update: { fullName: repo.fullName, isActive: true },
    });
  }
  return NextResponse.json({ ok: true });
}
