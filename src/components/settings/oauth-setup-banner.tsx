import { getOAuthConfigStatus } from "@/lib/integrations/oauth-config";

const SETUP: Array<{
  key: keyof ReturnType<typeof getOAuthConfigStatus>;
  label: string;
  anchor: string;
}> = [
  { key: "github", label: "GitHub", anchor: "#github" },
  { key: "jira", label: "Jira", anchor: "#jira" },
  { key: "discord", label: "Discord", anchor: "#discord" },
];

export function OAuthSetupBanner() {
  const status = getOAuthConfigStatus();
  const missing = SETUP.filter((s) => !status[s.key]);
  if (missing.length === 0) return null;

  return (
    <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-amber-950">
      <p className="font-semibold">OAuth not configured in .env</p>
      <p className="mt-1 text-sm">
        Connect buttons will fail until you add API keys and restart{" "}
        <code className="rounded bg-amber-100 px-1">npm run dev</code>. Copy from{" "}
        <code className="rounded bg-amber-100 px-1">.env.example</code> and follow{" "}
        <code className="rounded bg-amber-100 px-1">docs/OAUTH_SETUP_STEP_BY_STEP.md</code>
        .
      </p>
      <ul className="mt-2 list-inside list-disc text-sm">
        {missing.map((m) => (
          <li key={m.key}>
            <strong>{m.label}</strong> — not set (
            {m.key === "github" && "GITHUB_CLIENT_ID / GITHUB_CLIENT_SECRET"}
            {m.key === "jira" && "ATLASSIAN_CLIENT_ID / ATLASSIAN_CLIENT_SECRET"}
            {m.key === "discord" && "DISCORD_CLIENT_ID / DISCORD_CLIENT_SECRET"})
          </li>
        ))}
      </ul>
    </div>
  );
}
