import { PresenceStatus } from "@/lib/enums";
import { prisma } from "@/lib/db";

let botStarted = false;

export async function startDiscordBot() {
  if (botStarted || !process.env.DISCORD_BOT_TOKEN) return;
  botStarted = true;

  const { Client, GatewayIntentBits } = await import("discord.js");

  const client = new Client({
    intents: [
      GatewayIntentBits.Guilds,
      GatewayIntentBits.GuildVoiceStates,
      GatewayIntentBits.GuildMembers,
    ],
  });

  client.on("voiceStateUpdate", async (_old, newState) => {
    const discordUserId = newState.id;
    const user = await prisma.user.findUnique({ where: { discordUserId } });
    if (!user) return;

    const memberships = await prisma.startupMember.findMany({
      where: { userId: user.id },
      include: { startup: { include: { discordConfig: true } } },
    });

    for (const m of memberships) {
      const config = m.startup.discordConfig;
      if (!config?.guildId || newState.guild?.id !== config.guildId) continue;

      const working = JSON.parse(config.workingChannelIds || "[]") as string[];
      const away = JSON.parse(config.awayChannelIds || "[]") as string[];
      const channelId = newState.channelId;

      let status: string = PresenceStatus.OFFLINE;
      let channelName: string | null = null;

      if (channelId && working.includes(channelId)) {
        status = PresenceStatus.AVAILABLE;
        channelName = newState.channel?.name ?? null;
      } else if (channelId && away.includes(channelId)) {
        status = PresenceStatus.AWAY;
        channelName = newState.channel?.name ?? null;
      } else if (channelId) {
        status = PresenceStatus.IN_CALL;
        channelName = newState.channel?.name ?? null;
      }

      await prisma.presenceState.upsert({
        where: { startupId_userId: { startupId: m.startupId, userId: user.id } },
        create: {
          startupId: m.startupId,
          userId: user.id,
          status,
          channelId,
          channelName,
          lastSeenAt: new Date(),
        },
        update: {
          status,
          channelId,
          channelName,
          lastSeenAt: new Date(),
        },
      });
    }
  });

  await client.login(process.env.DISCORD_BOT_TOKEN);
}
