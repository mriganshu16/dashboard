import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { syncJiraCache } from "@/lib/integrations/jira";

export async function POST(req: Request) {
  const deliveryId = req.headers.get("x-atlassian-webhook-identifier") ?? crypto.randomUUID();
  const existing = await prisma.webhookDelivery.findUnique({
    where: { provider_deliveryId: { provider: "jira", deliveryId } },
  });
  if (existing?.processed) {
    return NextResponse.json({ ok: true, duplicate: true });
  }
  await prisma.webhookDelivery.upsert({
    where: { provider_deliveryId: { provider: "jira", deliveryId } },
    create: { provider: "jira", deliveryId, processed: true },
    update: { processed: true },
  });

  const body = await req.json();
  const startupId = (body as { startupId?: string }).startupId;
  if (startupId) {
    await syncJiraCache(startupId);
  }
  return NextResponse.json({ ok: true });
}
