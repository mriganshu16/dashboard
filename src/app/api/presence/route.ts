import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { getActiveStartupId } from "@/lib/session";
import { getStartupPresence } from "@/lib/presence";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const startupId = await getActiveStartupId(session.user.id);
  if (!startupId) {
    return NextResponse.json({ error: "No startup" }, { status: 400 });
  }
  const presence = await getStartupPresence(startupId);
  return NextResponse.json({ presence });
}
