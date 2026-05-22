import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { STARTUP_COOKIE } from "@/lib/session";

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { startupId } = (await req.json()) as { startupId: string };
  const membership = await prisma.startupMember.findUnique({
    where: {
      startupId_userId: { startupId, userId: session.user.id },
    },
  });
  if (!membership) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set(STARTUP_COOKIE, startupId, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
  });
  return res;
}
