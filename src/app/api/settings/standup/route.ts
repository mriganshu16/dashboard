import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { getActiveStartupId } from "@/lib/session";
import { requireStartupAccess } from "@/lib/tenancy";

const schema = z.object({
  timezone: z.string(),
  submitByHour: z.number().min(0).max(23),
  submitByMinute: z.number().min(0).max(59),
  graceMinutes: z.number().min(0).max(120),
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

  const config = await prisma.standupConfig.upsert({
    where: { startupId },
    create: { startupId, ...body },
    update: body,
  });
  return NextResponse.json({ config });
}
