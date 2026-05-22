import { NextResponse } from "next/server";
import { StandupStatus } from "@/lib/enums";
import { z } from "zod";
import { auth } from "@/lib/auth";
import {
  getOrCreateTodaySubmission,
  computeStandupStatus,
  todayInTimezone,
} from "@/lib/standup";
import { prisma } from "@/lib/db";
import { getActiveStartupId } from "@/lib/session";

const schema = z.object({
  yesterday: z.string(),
  today: z.string(),
  blockers: z.string(),
  submit: z.boolean().optional(),
});

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const startupId = await getActiveStartupId(session.user.id);
  if (!startupId) {
    return NextResponse.json({ error: "No startup" }, { status: 400 });
  }

  const submission = await getOrCreateTodaySubmission(
    startupId,
    session.user.id,
  );
  return NextResponse.json({ submission });
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const startupId = await getActiveStartupId(session.user.id);
  if (!startupId) {
    return NextResponse.json({ error: "No startup" }, { status: 400 });
  }

  const body = schema.parse(await req.json());
  const config = await prisma.standupConfig.findUnique({ where: { startupId } });
  const timezone = config?.timezone ?? "UTC";
  const date = todayInTimezone(timezone);

  const existing = await getOrCreateTodaySubmission(startupId, session.user.id);
  const cfg = config ?? {
    timezone: "UTC",
    submitByHour: 10,
    submitByMinute: 30,
    graceMinutes: 15,
  };

  if (body.submit) {
    if (!body.yesterday.trim() || !body.today.trim()) {
      return NextResponse.json(
        { error: "Yesterday and today's goals are required" },
        { status: 400 },
      );
    }
    const submittedAt = new Date();
    const status = computeStandupStatus(
      { status: StandupStatus.DRAFT, submittedAt },
      cfg,
      date,
      submittedAt,
    );
    const updated = await prisma.standupSubmission.update({
      where: { id: existing.id },
      data: {
        yesterday: body.yesterday,
        today: body.today,
        blockers: body.blockers,
        submittedAt,
        status,
      },
    });
    return NextResponse.json({ submission: updated });
  }

  const updated = await prisma.standupSubmission.update({
    where: { id: existing.id },
    data: {
      yesterday: body.yesterday,
      today: body.today,
      blockers: body.blockers,
      status: StandupStatus.DRAFT,
    },
  });
  return NextResponse.json({ submission: updated });
}
