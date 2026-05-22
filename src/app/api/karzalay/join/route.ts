import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { getKarzalayStartup } from "@/lib/karzalay";
import {
  getKarzalayFounderId,
  seedSprintTasksForUser,
} from "@/lib/karzalay-assignments";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8),
  inviteCode: z.string(),
});

export async function POST(req: Request) {
  const expected = process.env.KARZALAY_INVITE_CODE ?? "KARZALAY-BUILD";
  try {
    const body = schema.parse(await req.json());
    const email = body.email.trim().toLowerCase();
    if (body.inviteCode !== expected) {
      return NextResponse.json({ error: "Invalid invite code" }, { status: 403 });
    }

    const startup = await getKarzalayStartup();
    if (!startup) {
      return NextResponse.json({ error: "Karzalay HQ not initialized" }, { status: 500 });
    }

    const passwordHash = await bcrypt.hash(body.password, 10);
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      await prisma.user.update({
        where: { id: existing.id },
        data: { name: body.name, passwordHash },
      });
      const member = await prisma.startupMember.findUnique({
        where: { startupId_userId: { startupId: startup.id, userId: existing.id } },
      });
      if (member) {
        const founderId = await getKarzalayFounderId();
        if (founderId) {
          const count = await prisma.workAssignment.count({
            where: { startupId: startup.id, assigneeId: existing.id },
          });
          if (count === 0) {
            await seedSprintTasksForUser(startup.id, existing.id, founderId);
          }
        }
        return NextResponse.json({ ok: true, userId: existing.id, startupId: startup.id });
      }
      await prisma.startupMember.create({
        data: { startupId: startup.id, userId: existing.id, role: "MEMBER" },
      });
      const founderId = await getKarzalayFounderId();
      if (founderId) {
        await seedSprintTasksForUser(startup.id, existing.id, founderId);
      }
      return NextResponse.json({ ok: true, userId: existing.id, startupId: startup.id });
    }

    const user = await prisma.user.create({
      data: { email, name: body.name, passwordHash },
    });
    await prisma.startupMember.create({
      data: { startupId: startup.id, userId: user.id, role: "MEMBER" },
    });
    const founderId = await getKarzalayFounderId();
    if (founderId) {
      await seedSprintTasksForUser(startup.id, user.id, founderId);
    }
    return NextResponse.json({ ok: true, userId: user.id, startupId: startup.id });
  } catch (e) {
    if (e instanceof z.ZodError) {
      return NextResponse.json({ error: e.message }, { status: 400 });
    }
    console.error("karzalay join error:", e);
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "Join failed" },
      { status: 500 },
    );
  }
}
