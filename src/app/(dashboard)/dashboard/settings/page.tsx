import Link from "next/link";
import { auth } from "@/lib/auth";
import { getActiveStartupContext } from "@/lib/session";
import { prisma } from "@/lib/db";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { IntegrationType } from "@/lib/enums";
import { StandupSettingsForm } from "@/components/settings/standup-settings-form";
import { DiscordConfigForm } from "@/components/settings/discord-config-form";
import { OAuthSetupBanner } from "@/components/settings/oauth-setup-banner";

const ERROR_LABELS: Record<string, string> = {
  github: "GitHub authorization failed or was cancelled.",
  github_not_configured:
    "GitHub OAuth is not set up on this server (missing .env keys).",
  jira: "Jira authorization failed or was cancelled.",
  jira_not_configured:
    "Jira OAuth is not set up on this server (missing .env keys).",
  discord: "Discord authorization failed.",
};

export default async function SettingsPage({
  searchParams,
}: {
  searchParams: Promise<{ connected?: string; error?: string; hint?: string }>;
}) {
  const session = await auth();
  const ctx = await getActiveStartupContext(session!.user!.id);
  const params = await searchParams;
  const integrations = ctx!.startup.integrations;
  const user = await prisma.user.findUnique({
    where: { id: session!.user!.id },
  });

  const isConnected = (type: IntegrationType) =>
    integrations.some((i) => i.type === type && i.status === "CONNECTED");

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Settings</h1>
      {params.connected && (
        <p className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-800">
          Connected: {params.connected}
        </p>
      )}
      <OAuthSetupBanner />

      {params.error && (
        <div className="rounded-lg bg-red-50 p-3 text-sm text-red-800">
          <p>{ERROR_LABELS[params.error] ?? `Connection failed: ${params.error}`}</p>
          {params.hint && <p className="mt-2 text-red-700">{params.hint}</p>}
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Integrations</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-3">
          <Button asChild variant={isConnected(IntegrationType.DISCORD) ? "secondary" : "default"}>
            <Link href="/api/integrations/discord/connect">
              {isConnected(IntegrationType.DISCORD) ? "Reconnect Discord account" : "Connect Discord account"}
            </Link>
          </Button>
          <Button asChild variant={isConnected(IntegrationType.GITHUB) ? "secondary" : "default"}>
            <Link href="/api/integrations/github/connect">
              {isConnected(IntegrationType.GITHUB) ? "Reconnect GitHub" : "Connect GitHub"}
            </Link>
          </Button>
          <Button asChild variant={isConnected(IntegrationType.JIRA) ? "secondary" : "default"}>
            <Link href="/api/integrations/jira/connect">
              {isConnected(IntegrationType.JIRA) ? "Reconnect Jira" : "Connect Jira Cloud"}
            </Link>
          </Button>
        </CardContent>
      </Card>

      <DiscordConfigForm
        config={ctx!.startup.discordConfig}
        discordLinked={!!user?.discordUserId}
      />

      <StandupSettingsForm config={ctx!.startup.standupConfig} />

      <Card>
        <CardHeader>
          <CardTitle>GitHub repos</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="mb-3 text-sm text-zinc-500">
            After connecting GitHub, add repos via API or seed data for demo.
          </p>
          <GithubReposForm />
        </CardContent>
      </Card>
    </div>
  );
}

async function addGithubRepo(formData: FormData) {
  "use server";
  const { auth } = await import("@/lib/auth");
  const { getActiveStartupId } = await import("@/lib/session");
  const { prisma } = await import("@/lib/db");
  const session = await auth();
  if (!session?.user?.id) return;
  const startupId = await getActiveStartupId(session.user.id);
  const fullName = formData.get("fullName") as string;
  if (!startupId || !fullName) return;
  await prisma.githubRepo.upsert({
    where: { startupId_repoId: { startupId, repoId: fullName } },
    create: { startupId, repoId: fullName, fullName },
    update: { fullName, isActive: true },
  });
}

function GithubReposForm() {
  return (
    <form action={addGithubRepo} className="flex gap-2">
      <input
        name="fullName"
        placeholder="owner/repo"
        className="flex-1 rounded-lg border px-3 py-2 text-sm"
      />
      <Button type="submit" size="sm">
        Add repo
      </Button>
    </form>
  );
}
