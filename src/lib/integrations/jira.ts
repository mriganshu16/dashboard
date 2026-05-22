import { IntegrationType, IntegrationStatus } from "@/lib/enums";
import { prisma } from "@/lib/db";
import { encrypt, safeDecrypt } from "@/lib/encryption";
import type { IntegrationHealth } from "./types";

const ATLASSIAN_AUTH_URL = "https://auth.atlassian.com/authorize";
const ATLASSIAN_TOKEN_URL = "https://auth.atlassian.com/oauth/token";
const ATLASSIAN_RESOURCES = "https://api.atlassian.com/oauth/token/accessible-resources";

export function getJiraAuthUrl(state: string): string {
  const params = new URLSearchParams({
    audience: "api.atlassian.com",
    client_id: process.env.ATLASSIAN_CLIENT_ID ?? "",
    scope: "read:jira-work write:jira-work offline_access",
    redirect_uri: process.env.JIRA_REDIRECT_URI ?? "",
    state,
    response_type: "code",
    prompt: "consent",
  });
  return `${ATLASSIAN_AUTH_URL}?${params}`;
}

export async function connectJira(
  startupId: string,
  code: string,
): Promise<void> {
  const tokenRes = await fetch(ATLASSIAN_TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      grant_type: "authorization_code",
      client_id: process.env.ATLASSIAN_CLIENT_ID,
      client_secret: process.env.ATLASSIAN_CLIENT_SECRET,
      code,
      redirect_uri: process.env.JIRA_REDIRECT_URI,
    }),
  });
  const tokens = (await tokenRes.json()) as {
    access_token?: string;
    refresh_token?: string;
    expires_in?: number;
    error?: string;
  };
  if (!tokens.access_token) throw new Error(tokens.error ?? "Jira OAuth failed");

  const resourcesRes = await fetch(ATLASSIAN_RESOURCES, {
    headers: { Authorization: `Bearer ${tokens.access_token}` },
  });
  const resources = (await resourcesRes.json()) as Array<{
    id: string;
    url: string;
    name: string;
    scopes: string[];
  }>;
  const cloud = resources[0];
  if (!cloud) throw new Error("No accessible Jira cloud site");

  const expiresAt = tokens.expires_in
    ? new Date(Date.now() + tokens.expires_in * 1000)
    : null;

  await prisma.integrationConnection.upsert({
    where: { startupId_type: { startupId, type: IntegrationType.JIRA } },
    create: {
      startupId,
      type: IntegrationType.JIRA,
      status: IntegrationStatus.CONNECTED,
      accessToken: encrypt(tokens.access_token),
      refreshToken: tokens.refresh_token ? encrypt(tokens.refresh_token) : null,
      expiresAt,
      metadata: JSON.stringify({
        cloudId: cloud.id,
        siteUrl: cloud.url,
        siteName: cloud.name,
      }),
    },
    update: {
      status: IntegrationStatus.CONNECTED,
      accessToken: encrypt(tokens.access_token),
      refreshToken: tokens.refresh_token ? encrypt(tokens.refresh_token) : null,
      expiresAt,
      metadata: JSON.stringify({
        cloudId: cloud.id,
        siteUrl: cloud.url,
        siteName: cloud.name,
      }),
    },
  });
}

async function getJiraContext(startupId: string) {
  const conn = await prisma.integrationConnection.findUnique({
    where: { startupId_type: { startupId, type: IntegrationType.JIRA } },
  });
  const token = safeDecrypt(conn?.accessToken);
  const meta = conn?.metadata ? JSON.parse(conn.metadata) : null;
  if (!token || !meta?.cloudId) return null;
  return { token, cloudId: meta.cloudId as string, siteUrl: meta.siteUrl as string };
}

export async function jiraHealth(startupId: string): Promise<IntegrationHealth> {
  const ctx = await getJiraContext(startupId);
  if (!ctx) return { ok: false, message: "Not connected" };
  try {
    const res = await fetch(
      `https://api.atlassian.com/ex/jira/${ctx.cloudId}/rest/api/3/myself`,
      { headers: { Authorization: `Bearer ${ctx.token}` } },
    );
    if (!res.ok) throw new Error(await res.text());
    return { ok: true, lastSync: new Date() };
  } catch (e) {
    return { ok: false, message: e instanceof Error ? e.message : "Error" };
  }
}

export async function fetchJiraIssues(startupId: string, accountId?: string) {
  const ctx = await getJiraContext(startupId);
  if (!ctx) return { issues: [], board: [] };

  const jql = accountId
    ? `assignee = "${accountId}" AND resolution = Unresolved ORDER BY updated DESC`
    : `resolution = Unresolved ORDER BY updated DESC`;

  const res = await fetch(
    `https://api.atlassian.com/ex/jira/${ctx.cloudId}/rest/api/3/search/jql`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${ctx.token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        jql,
        maxResults: 50,
        fields: ["summary", "status", "priority", "assignee", "labels"],
      }),
    },
  );
  const data = (await res.json()) as {
    issues?: Array<{
      id: string;
      key: string;
      fields: {
        summary: string;
        status: { name: string };
        priority?: { name: string };
        assignee?: { displayName: string; accountId: string };
        labels: string[];
      };
    }>;
  };

  const issues = (data.issues ?? []).map((i) => ({
    id: i.id,
    key: i.key,
    summary: i.fields.summary,
    status: i.fields.status.name,
    priority: i.fields.priority?.name ?? "None",
    assignee: i.fields.assignee?.displayName,
    labels: i.fields.labels,
    url: `${ctx.siteUrl}/browse/${i.key}`,
  }));

  const board = groupByStatus(issues);
  return { issues, board, siteUrl: ctx.siteUrl };
}

function groupByStatus(
  issues: Array<{ status: string; key: string; summary: string; priority: string; url: string }>,
) {
  const map = new Map<string, typeof issues>();
  for (const issue of issues) {
    const list = map.get(issue.status) ?? [];
    list.push(issue);
    map.set(issue.status, list);
  }
  return Array.from(map.entries()).map(([status, items]) => ({ status, items }));
}

export async function jiraAddComment(
  startupId: string,
  issueKey: string,
  body: string,
) {
  const ctx = await getJiraContext(startupId);
  if (!ctx) throw new Error("Jira not connected");

  const res = await fetch(
    `https://api.atlassian.com/ex/jira/${ctx.cloudId}/rest/api/3/issue/${issueKey}/comment`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${ctx.token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        body: {
          type: "doc",
          version: 1,
          content: [
            {
              type: "paragraph",
              content: [{ type: "text", text: body }],
            },
          ],
        },
      }),
    },
  );
  if (!res.ok) throw new Error(await res.text());
}

export async function syncJiraCache(startupId: string) {
  const data = await fetchJiraIssues(startupId);
  await prisma.externalEntityCache.upsert({
    where: {
      startupId_provider_externalId: {
        startupId,
        provider: IntegrationType.JIRA,
        externalId: "dashboard-summary",
      },
    },
    create: {
      startupId,
      provider: IntegrationType.JIRA,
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
