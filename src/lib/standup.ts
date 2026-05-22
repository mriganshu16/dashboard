import { StandupStatus } from "@/lib/enums";
import { formatInTimeZone, toZonedTime } from "date-fns-tz";
import { prisma } from "@/lib/db";

export function todayInTimezone(timezone: string): string {
  return formatInTimeZone(new Date(), timezone, "yyyy-MM-dd");
}

export function getStandupDeadline(
  date: string,
  config: { timezone: string; submitByHour: number; submitByMinute: number; graceMinutes: number },
): { deadline: Date; graceEnd: Date } {
  const [year, month, day] = date.split("-").map(Number);
  const localStr = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}T${String(config.submitByHour).padStart(2, "0")}:${String(config.submitByMinute).padStart(2, "0")}:00`;
  const deadlineLocal = toZonedTime(new Date(localStr), config.timezone);
  const graceEnd = new Date(
    deadlineLocal.getTime() + config.graceMinutes * 60 * 1000,
  );
  return { deadline: deadlineLocal, graceEnd };
}

export function computeStandupStatus(
  submission: { status: string; submittedAt: Date | null },
  config: { timezone: string; submitByHour: number; submitByMinute: number; graceMinutes: number },
  date: string,
  now = new Date(),
): string {
  if (submission.status === "MISSED") return StandupStatus.MISSED;
  if (submission.submittedAt) {
    const { graceEnd } = getStandupDeadline(date, config);
    if (submission.submittedAt > graceEnd) return StandupStatus.LATE;
    return StandupStatus.SUBMITTED;
  }
  const { graceEnd } = getStandupDeadline(date, config);
  if (now > graceEnd) return StandupStatus.MISSED;
  return submission.status;
}

export async function getOrCreateTodaySubmission(
  startupId: string,
  userId: string,
) {
  const config = await prisma.standupConfig.findUnique({ where: { startupId } });
  const timezone = config?.timezone ?? "UTC";
  const date = todayInTimezone(timezone);

  return prisma.standupSubmission.upsert({
    where: { startupId_userId_date: { startupId, userId, date } },
    create: { startupId, userId, date, status: StandupStatus.DRAFT },
    update: {},
  });
}

export async function processStandupDeadlines(startupId?: string) {
  const startups = await prisma.startup.findMany({
    where: startupId ? { id: startupId } : undefined,
    include: { standupConfig: true, members: true },
  });

  let updated = 0;
  for (const startup of startups) {
    const config = startup.standupConfig ?? {
      timezone: "UTC",
      submitByHour: 10,
      submitByMinute: 30,
      graceMinutes: 15,
    };
    const date = todayInTimezone(config.timezone);
    const { graceEnd } = getStandupDeadline(date, config);
    if (new Date() <= graceEnd) continue;

    for (const member of startup.members) {
      const sub = await prisma.standupSubmission.findUnique({
        where: {
          startupId_userId_date: {
            startupId: startup.id,
            userId: member.userId,
            date,
          },
        },
      });
      if (!sub || sub.status === StandupStatus.SUBMITTED || sub.status === StandupStatus.LATE) {
        if (!sub) {
          await prisma.standupSubmission.create({
            data: {
              startupId: startup.id,
              userId: member.userId,
              date,
              status: StandupStatus.MISSED,
            },
          });
          updated++;
        } else if (!sub.submittedAt && sub.status !== StandupStatus.MISSED) {
          await prisma.standupSubmission.update({
            where: { id: sub.id },
            data: { status: StandupStatus.MISSED },
          });
          updated++;
        }
        continue;
      }
      if (!sub.submittedAt && sub.status !== StandupStatus.MISSED) {
        await prisma.standupSubmission.update({
          where: { id: sub.id },
          data: { status: StandupStatus.MISSED },
        });
        updated++;
      }
    }
  }
  return updated;
}

export async function getTeamStandupBoard(startupId: string, date?: string) {
  const config = await prisma.standupConfig.findUnique({ where: { startupId } });
  const timezone = config?.timezone ?? "UTC";
  const targetDate = date ?? todayInTimezone(timezone);

  const members = await prisma.startupMember.findMany({
    where: { startupId },
    include: {
      user: { select: { id: true, name: true, email: true, image: true, discordUserId: true } },
    },
  });

  const submissions = await prisma.standupSubmission.findMany({
    where: { startupId, date: targetDate },
  });
  const subMap = new Map(submissions.map((s) => [s.userId, s]));

  const cfg = config ?? {
    timezone: "UTC",
    submitByHour: 10,
    submitByMinute: 30,
    graceMinutes: 15,
  };

  return members.map((m) => {
    const sub = subMap.get(m.userId);
    const status = sub
      ? computeStandupStatus(sub, cfg, targetDate)
      : StandupStatus.MISSED;
    return {
      user: m.user,
      role: m.role,
      submission: sub
        ? { ...sub, status }
        : null,
      status,
    };
  });
}
