import { IntegrationType, PresenceStatus } from "@/lib/enums";
import { prisma } from "@/lib/db";
import { getTeamStandupBoard, getOrCreateTodaySubmission } from "@/lib/standup";
import { getStartupPresence } from "@/lib/presence";
import { fetchGithubData } from "@/lib/integrations/github";
import { fetchJiraIssues } from "@/lib/integrations/jira";

export async function getStartupDashboardData(startupId: string, userId: string) {
  const [teamBoard, submission, presence, integrations, githubConn, jiraConn] =
    await Promise.all([
      getTeamStandupBoard(startupId),
      getOrCreateTodaySubmission(startupId, userId),
      getStartupPresence(startupId),
      prisma.integrationConnection.findMany({ where: { startupId } }),
      prisma.integrationConnection.findUnique({
        where: { startupId_type: { startupId, type: IntegrationType.GITHUB } },
      }),
      prisma.integrationConnection.findUnique({
        where: { startupId_type: { startupId, type: IntegrationType.JIRA } },
      }),
    ]);

  type PrItem = {
    id: number;
    title: string;
    url: string;
    repo?: string;
    author?: string;
  };
  type JiraIssue = {
    key: string;
    summary: string;
    url: string;
    status?: string;
    priority?: string;
  };
  let github: { prs: PrItem[]; reviews: PrItem[]; activity: unknown[] } = {
    prs: [],
    reviews: [],
    activity: [],
  };
  let jira: {
    issues: JiraIssue[];
    board: Array<{ status: string; items: JiraIssue[] }>;
  } = { issues: [], board: [] };

  if (githubConn?.status === "CONNECTED") {
    try {
      github = await fetchGithubData(startupId);
    } catch {
      /* demo without token */
    }
  }
  if (jiraConn?.status === "CONNECTED") {
    try {
      jira = await fetchJiraIssues(startupId);
    } catch {
      /* demo without token */
    }
  }

  const submitted = teamBoard.filter(
    (m) => m.status === "SUBMITTED" || m.status === "LATE",
  ).length;
  const standupPercent =
    teamBoard.length > 0
      ? Math.round((submitted / teamBoard.length) * 100)
      : 0;
  const presenceCount = presence.filter(
    (p) => p.status === PresenceStatus.AVAILABLE || p.status === PresenceStatus.IN_CALL,
  ).length;

  return {
    teamBoard,
    submission,
    presence,
    integrations,
    stats: {
      presenceCount,
      standupPercent,
      openPrs: github.prs.length,
      openIssues: jira.issues.length,
    },
    github,
    jira,
  };
}
