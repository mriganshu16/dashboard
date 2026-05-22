import { prisma } from "@/lib/db";
import { getActiveStartupId } from "@/lib/session";

export type ConnectState = {
  startupId: string;
  userId?: string;
  returnTo?: string;
};

export async function resolveConnectStartupId(
  userId: string,
  requestedStartupId?: string | null,
): Promise<string | null> {
  if (requestedStartupId) {
    const membership = await prisma.startupMember.findUnique({
      where: {
        startupId_userId: { startupId: requestedStartupId, userId },
      },
    });
    if (membership) return requestedStartupId;
  }
  return getActiveStartupId(userId);
}

export function encodeConnectState(state: ConnectState): string {
  return Buffer.from(JSON.stringify(state)).toString("base64url");
}

export function decodeConnectState(state: string): ConnectState {
  return JSON.parse(Buffer.from(state, "base64url").toString()) as ConnectState;
}

export function appBaseUrl(): string {
  return process.env.AUTH_URL?.trim() || "http://localhost:3000";
}

export function settingsUrl(query?: Record<string, string>): string {
  const url = new URL("/dashboard/settings", appBaseUrl());
  if (query) {
    for (const [k, v] of Object.entries(query)) url.searchParams.set(k, v);
  }
  return url.toString();
}
