import { NextResponse } from "next/server";
import { connectDiscordUser } from "@/lib/integrations/discord-oauth";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  if (!code || !state) {
    return NextResponse.redirect(
      new URL("/dashboard/settings?error=discord", process.env.AUTH_URL),
    );
  }
  try {
    const { userId } = JSON.parse(
      Buffer.from(state, "base64url").toString(),
    ) as { userId: string };
    await connectDiscordUser(userId, code);
    return NextResponse.redirect(
      new URL("/dashboard/settings?connected=discord-user", process.env.AUTH_URL),
    );
  } catch {
    return NextResponse.redirect(
      new URL("/dashboard/settings?error=discord", process.env.AUTH_URL),
    );
  }
}
