import { Octokit } from "@octokit/rest";
import { IntegrationType, IntegrationStatus } from "@/lib/enums";
import { prisma } from "@/lib/db";
import { encrypt, safeDecrypt } from "@/lib/encryption";
import type { IntegrationHealth } from "./types";

const GITHUB_AUTH_URL = "https://github.com/login/oauth/authorize";
const GITHUB_TOKEN_URL = "https://github.com/login/oauth/access_token";

export function getGithubAuthUrl(state: string): string {
  const params = new URLSearchParams({
    client_id: process.env.GITHUB_CLIENT_ID ?? "",
    redirect_uri: process.env.GITHUB_REDIRECT_URI ?? "",
    scope: "repo read:user",
    state,
  });
  return `${GITHUB_AUTH_URL}?${params}`;
}

export async function connectGithub(
  startupId: string,
  code: string,
): Promise<void> {
  const res = await fetch(GITHUB_TOKEN_URL, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      client_id: process.env.GITHUB_CLIENT_ID,
      client_secret: process.env.GITHUB_CLIENT_SECRET,
      code,
    }),
  });
  const data = (await res.json()) as {
    access_token?: string;
    error?: string;
  };
  if (!data.access_token) throw new Error(data.error ?? "GitHub OAuth failed");

  await prisma.integrationConnection.upsert({
    where: { startupId_type: { startupId, type: IntegrationType.GITHUB } },
    create: {
      startupId,
      type: IntegrationType.GITHUB,
      status: IntegrationStatus.CONNECTED,
      accessToken: encrypt(data.access_token),
    },
    update: {
      status: IntegrationStatus.CONNECTED,
      accessToken: encrypt(data.access_token),
    },
  });
}

async function getOctokit(startupId: string): Promise<Octokit | null> {
  const conn = await prisma.integrationConnection.findUnique({
    where: { startupId_type: { startupId, type: IntegrationType.GITHUB } },
  });
  const token = safeDecrypt(conn?.accessToken);
  if (!token) return null;
  return new Octokit({ auth: token });
}

export async function githubHealth(startupId: string): Promise<IntegrationHealth> {
  const octokit = await getOctokit(startupId);
  if (!octokit) return { ok: false, message: "Not connected" };
  try {
    await octokit.users.getAuthenticated();
    return { ok: true, lastSync: new Date() };
  } catch (e) {
    return { ok: false, message: e instanceof Error ? e.message : "Error" };
  }
}

export async function fetchGithubData(startupId: string, userLogin?: string) {
  const octokit = await getOctokit(startupId);
  if (!octokit) return { prs: [], reviews: [], activity: [] };

  const repos = await prisma.githubRepo.findMany({
    where: { startupId, isActive: true },
  });

  const prs: Array<{
    id: number;
    title: string;
    url: string;
    repo: string;
    state: string;
    author: string;
    updatedAt: string;
  }> = [];
  const reviews: typeof prs = [];
  const activity: Array<{ type: string; title: string; url: string; at: string }> = [];

  for (const repo of repos) {
    const [owner, name] = repo.fullName.split("/");
    try {
      const { data: pullRequests } = await octokit.pulls.list({
        owner,
        repo: name,
        state: "open",
        per_page: 20,
      });
      for (const pr of pullRequests) {
        const item = {
          id: pr.id,
          title: pr.title,
          url: pr.html_url,
          repo: repo.fullName,
          state: pr.state,
          author: pr.user?.login ?? "unknown",
          updatedAt: pr.updated_at,
        };
        prs.push(item);
        if (userLogin && pr.user?.login === userLogin) {
          activity.push({
            type: "pr_opened",
            title: pr.title,
            url: pr.html_url,
            at: pr.created_at,
          });
        }
        if (userLogin) {
          const { data: reviewRequests } = await octokit.pulls.listRequestedReviewers({
            owner,
            repo: name,
            pull_number: pr.number,
          });
          if (
            reviewRequests.users?.some((u) => u.login === userLogin)
          ) {
            reviews.push(item);
          }
        }
      }
    } catch {
      // repo may be inaccessible
    }
  }

  return { prs, reviews, activity };
}

export async function syncGithubCache(startupId: string) {
  const data = await fetchGithubData(startupId);
  await prisma.externalEntityCache.upsert({
    where: {
      startupId_provider_externalId: {
        startupId,
        provider: IntegrationType.GITHUB,
        externalId: "dashboard-summary",
      },
    },
    create: {
      startupId,
      provider: IntegrationType.GITHUB,
      externalId: "dashboard-summary",
      entityType: "summary",
      payload: JSON.stringify(data),
    },
    update: {
      payload: JSON.stringify(data),
      fetchedAt: new Date(),
    },
  });
}
