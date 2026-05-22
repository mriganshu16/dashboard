import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { getActiveStartupId } from "@/lib/session";
import { requireStartupAccess } from "@/lib/tenancy";
import { connectDiscordStartup } from "@/lib/integrations/discord-oauth";
import { updateDiscordChannels } from "@/lib/presence";

const schema = z.object({
  guildId: z.string().optional(),
  workingChannelIds: z.array(z.string()).optional(),
  awayChannelIds: z.array(z.string()).optional(),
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
  if (body.guildId) {
    await connectDiscordStartup(startupId, body.guildId);
  }
  if (body.workingChannelIds) {
    await updateDiscordChannels(
      startupId,
      body.workingChannelIds,
      body.awayChannelIds ?? [],
    );
  }
  return NextResponse.json({ ok: true });
}
