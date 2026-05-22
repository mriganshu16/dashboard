export type OAuthProvider = "github" | "jira" | "discord";

export function isGithubOAuthConfigured(): boolean {
  return !!(
    process.env.GITHUB_CLIENT_ID?.trim() &&
    process.env.GITHUB_CLIENT_SECRET?.trim()
  );
}

export function isJiraOAuthConfigured(): boolean {
  return !!(
    process.env.ATLASSIAN_CLIENT_ID?.trim() &&
    process.env.ATLASSIAN_CLIENT_SECRET?.trim()
  );
}

export function isDiscordOAuthConfigured(): boolean {
  return !!(
    process.env.DISCORD_CLIENT_ID?.trim() &&
    process.env.DISCORD_CLIENT_SECRET?.trim()
  );
}

export function getOAuthConfigStatus() {
  return {
    github: isGithubOAuthConfigured(),
    jira: isJiraOAuthConfigured(),
    discord: isDiscordOAuthConfigured(),
  };
}

export function oauthSetupMessage(provider: OAuthProvider): string {
  switch (provider) {
    case "github":
      return "Add GITHUB_CLIENT_ID and GITHUB_CLIENT_SECRET to .env (see docs/KARZALAY_YOUR_SPRINT.md#github), then restart npm run dev.";
    case "jira":
      return "Add ATLASSIAN_CLIENT_ID and ATLASSIAN_CLIENT_SECRET to .env (see docs/KARZALAY_YOUR_SPRINT.md#jira), then restart npm run dev.";
    case "discord":
      return "Add DISCORD_CLIENT_ID and DISCORD_CLIENT_SECRET to .env, then restart npm run dev.";
  }
}
