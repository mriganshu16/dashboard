import { NextResponse } from "next/server";
import { processStandupDeadlines } from "@/lib/standup";

export async function POST(req: Request) {
  const secret = req.headers.get("authorization")?.replace("Bearer ", "");
  if (secret !== process.env.CRON_SECRET) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const updated = await processStandupDeadlines();
  return NextResponse.json({ ok: true, updated });
}
