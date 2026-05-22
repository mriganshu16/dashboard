import { PresenceStatus } from "@/lib/enums";
import { prisma } from "@/lib/db";

export async function getStartupPresence(startupId: string) {
  return prisma.presenceState.findMany({
    where: { startupId },
    include: {
      user: {
        select: { id: true, name: true, image: true, discordUserId: true },
      },
    },
  });
}

export async function setManualPresence(
  startupId: string,
  userId: string,
  status: string,
) {
  await prisma.presenceState.upsert({
    where: { startupId_userId: { startupId, userId } },
    create: {
      startupId,
      userId,
      status,
      lastSeenAt: new Date(),
    },
    update: { status, lastSeenAt: new Date() },
  });
}

export async function updateDiscordChannels(
  startupId: string,
  workingChannelIds: string[],
  awayChannelIds: string[],
) {
  await prisma.discordConfig.upsert({
    where: { startupId },
    create: {
      startupId,
      workingChannelIds: JSON.stringify(workingChannelIds),
      awayChannelIds: JSON.stringify(awayChannelIds),
    },
    update: {
      workingChannelIds: JSON.stringify(workingChannelIds),
      awayChannelIds: JSON.stringify(awayChannelIds),
    },
  });
}

export { PresenceStatus };
