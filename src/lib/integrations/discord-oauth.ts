import { IntegrationType, IntegrationStatus } from "@/lib/enums";
import { prisma } from "@/lib/db";

const DISCORD_AUTH_URL = "https://discord.com/api/oauth2/authorize";
const DISCORD_TOKEN_URL = "https://discord.com/api/oauth2/token";

export function getDiscordAuthUrl(state: string): string {
  const params = new URLSearchParams({
    client_id: process.env.DISCORD_CLIENT_ID ?? "",
    redirect_uri: process.env.DISCORD_REDIRECT_URI ?? "",
    response_type: "code",
    scope: "identify guilds",
    state,
  });
  return `${DISCORD_AUTH_URL}?${params}`;
}

export async function connectDiscordUser(
  userId: string,
  code: string,
): Promise<void> {
  const body = new URLSearchParams({
    client_id: process.env.DISCORD_CLIENT_ID ?? "",
    client_secret: process.env.DISCORD_CLIENT_SECRET ?? "",
    grant_type: "authorization_code",
    code,
    redirect_uri: process.env.DISCORD_REDIRECT_URI ?? "",
  });
  const res = await fetch(DISCORD_TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });
  const data = (await res.json()) as {
    access_token?: string;
    error?: string;
  };
  if (!data.access_token) throw new Error(data.error ?? "Discord OAuth failed");

  const userRes = await fetch("https://discord.com/api/users/@me", {
    headers: { Authorization: `Bearer ${data.access_token}` },
  });
  const discordUser = (await userRes.json()) as { id: string };
  await prisma.user.update({
    where: { id: userId },
    data: { discordUserId: discordUser.id },
  });
}

export async function connectDiscordStartup(
  startupId: string,
  guildId: string,
): Promise<void> {
  await prisma.integrationConnection.upsert({
    where: { startupId_type: { startupId, type: IntegrationType.DISCORD } },
    create: {
      startupId,
      type: IntegrationType.DISCORD,
      status: IntegrationStatus.CONNECTED,
      metadata: JSON.stringify({ guildId }),
    },
    update: {
      status: IntegrationStatus.CONNECTED,
      metadata: JSON.stringify({ guildId }),
    },
  });
  await prisma.discordConfig.upsert({
    where: { startupId },
    create: { startupId, guildId },
    update: { guildId },
  });
}

export async function discordHealth(startupId: string) {
  const conn = await prisma.integrationConnection.findUnique({
    where: { startupId_type: { startupId, type: IntegrationType.DISCORD } },
  });
  if (!conn || conn.status !== IntegrationStatus.CONNECTED) {
    return { ok: false, message: "Not connected" };
  }
  return {
    ok: !!process.env.DISCORD_BOT_TOKEN,
    message: process.env.DISCORD_BOT_TOKEN ? undefined : "Bot token missing",
    lastSync: new Date(),
  };
}
