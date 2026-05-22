import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { getActiveStartupId } from "@/lib/session";
import { fetchGithubData } from "@/lib/integrations/github";
import { IntegrationType } from "@/lib/enums";
import { prisma } from "@/lib/db";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const startupId = await getActiveStartupId(session.user.id);
  if (!startupId) {
    return NextResponse.json({ error: "No startup" }, { status: 400 });
  }

  const cached = await prisma.externalEntityCache.findUnique({
    where: {
      startupId_provider_externalId: {
        startupId,
        provider: IntegrationType.GITHUB,
        externalId: "dashboard-summary",
      },
    },
  });
  if (cached) {
    return NextResponse.json(JSON.parse(cached.payload));
  }
  const data = await fetchGithubData(startupId);
  return NextResponse.json(data);
}
