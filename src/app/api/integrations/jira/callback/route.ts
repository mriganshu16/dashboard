import { NextResponse } from "next/server";
import { connectJira } from "@/lib/integrations/jira";
import {
  appBaseUrl,
  decodeConnectState,
  settingsUrl,
} from "@/lib/integrations/connect-context";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  if (!code || !state) {
    return NextResponse.redirect(settingsUrl({ error: "jira" }));
  }
  try {
    const { startupId, returnTo } = decodeConnectState(state);
    await connectJira(startupId, code);
    const dest = new URL(returnTo ?? "/dashboard/settings", appBaseUrl());
    dest.searchParams.set("connected", "jira");
    return NextResponse.redirect(dest);
  } catch (e) {
    console.error("jira callback error:", e);
    return NextResponse.redirect(
      settingsUrl({
        error: "jira",
        hint: e instanceof Error ? e.message : "OAuth failed",
      }),
    );
  }
}
