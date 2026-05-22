import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { slugify } from "@/lib/utils";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8),
  organizationName: z.string().min(2),
  startupName: z.string().min(2),
});

export async function POST(req: Request) {
  try {
    const body = schema.parse(await req.json());
    const existing = await prisma.user.findUnique({
      where: { email: body.email },
    });
    if (existing) {
      return NextResponse.json({ error: "Email already registered" }, { status: 400 });
    }

    const passwordHash = await bcrypt.hash(body.password, 10);
    const orgSlug = slugify(body.organizationName);
    const startupSlug = slugify(body.startupName);

    const result = await prisma.$transaction(async (tx) => {
      const user = await tx.user.create({
        data: {
          email: body.email,
          name: body.name,
          passwordHash,
        },
      });
      const org = await tx.organization.create({
        data: {
          name: body.organizationName,
          slug: `${orgSlug}-${Date.now().toString(36)}`,
        },
      });
      await tx.organizationMember.create({
        data: {
          organizationId: org.id,
          userId: user.id,
          role: "OWNER",
        },
      });
      const startup = await tx.startup.create({
        data: {
          organizationId: org.id,
          name: body.startupName,
          slug: startupSlug,
        },
      });
      await tx.startupMember.create({
        data: {
          startupId: startup.id,
          userId: user.id,
          role: "OWNER",
        },
      });
      await tx.standupConfig.create({
        data: { startupId: startup.id, timezone: "Asia/Kolkata" },
      });
      return { user, org, startup };
    });

    return NextResponse.json({
      ok: true,
      startupId: result.startup.id,
    });
  } catch (e) {
    if (e instanceof z.ZodError) {
      return NextResponse.json({ error: e.message }, { status: 400 });
    }
    return NextResponse.json({ error: "Registration failed" }, { status: 500 });
  }
}
