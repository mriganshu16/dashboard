import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { syncGithubCache } from "@/lib/integrations/github";

export async function POST(req: Request) {
  const deliveryId = req.headers.get("x-github-delivery");
  if (!deliveryId) {
    return NextResponse.json({ error: "No delivery id" }, { status: 400 });
  }
  const existing = await prisma.webhookDelivery.findUnique({
    where: { provider_deliveryId: { provider: "github", deliveryId } },
  });
  if (existing?.processed) {
    return NextResponse.json({ ok: true, duplicate: true });
  }
  await prisma.webhookDelivery.upsert({
    where: { provider_deliveryId: { provider: "github", deliveryId } },
    create: { provider: "github", deliveryId, processed: true },
    update: { processed: true },
  });

  const payload = await req.json();
  const startupId = payload?.installation?.account?.id
    ? undefined
    : (payload as { startupId?: string }).startupId;

  if (startupId) {
    await syncGithubCache(startupId);
  }
  return NextResponse.json({ ok: true });
}
