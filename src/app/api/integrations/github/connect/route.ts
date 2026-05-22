import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { getGithubAuthUrl } from "@/lib/integrations/github";
import {
  appBaseUrl,
  encodeConnectState,
  resolveConnectStartupId,
  settingsUrl,
} from "@/lib/integrations/connect-context";
import {
  isGithubOAuthConfigured,
  oauthSetupMessage,
} from "@/lib/integrations/oauth-config";

export async function GET(req: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.redirect(new URL("/login", appBaseUrl()));
  }
  if (!isGithubOAuthConfigured()) {
    return NextResponse.redirect(
      settingsUrl({
        error: "github_not_configured",
        hint: oauthSetupMessage("github"),
      }),
    );
  }
  const url = new URL(req.url);
  const startupId = await resolveConnectStartupId(
    session.user.id,
    url.searchParams.get("startupId"),
  );
  if (!startupId) {
    return NextResponse.json({ error: "No startup" }, { status: 400 });
  }
  const returnTo = url.searchParams.get("returnTo") ?? "/dashboard/settings";
  const state = encodeConnectState({
    startupId,
    userId: session.user.id,
    returnTo,
  });
  return NextResponse.redirect(getGithubAuthUrl(state));
}
