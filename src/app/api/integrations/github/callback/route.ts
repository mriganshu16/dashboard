import { NextResponse } from "next/server";
import { connectGithub } from "@/lib/integrations/github";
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
    return NextResponse.redirect(settingsUrl({ error: "github" }));
  }
  try {
    const { startupId, returnTo } = decodeConnectState(state);
    await connectGithub(startupId, code);
    const dest = new URL(returnTo ?? "/dashboard/settings", appBaseUrl());
    dest.searchParams.set("connected", "github");
    return NextResponse.redirect(dest);
  } catch (e) {
    console.error("github callback error:", e);
    return NextResponse.redirect(
      settingsUrl({
        error: "github",
        hint: e instanceof Error ? e.message : "OAuth failed",
      }),
    );
  }
}
