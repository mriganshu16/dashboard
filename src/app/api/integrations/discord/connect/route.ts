import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { getDiscordAuthUrl } from "@/lib/integrations/discord-oauth";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.redirect(new URL("/login", process.env.AUTH_URL));
  }
  const state = Buffer.from(
    JSON.stringify({ userId: session.user.id, type: "user" }),
  ).toString("base64url");
  return NextResponse.redirect(getDiscordAuthUrl(state));
}
