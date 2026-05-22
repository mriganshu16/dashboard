import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { z } from "zod";

const schema = z.object({
  status: z.enum(["TODO", "IN_PROGRESS", "DONE"]),
});

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await params;
  const body = schema.parse(await req.json());

  const task = await prisma.workAssignment.findUnique({ where: { id } });
  if (!task || task.assigneeId !== session.user.id) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const updated = await prisma.workAssignment.update({
    where: { id },
    data: {
      status: body.status,
      completedAt: body.status === "DONE" ? new Date() : null,
    },
  });
  return NextResponse.json({ task: updated });
}
