import { PrismaClient } from "@prisma/client";
import { IntegrationType, IntegrationStatus, PresenceStatus } from "../src/lib/enums";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("demo1234", 10);

  const user = await prisma.user.upsert({
    where: { email: "demo@virtualoffice.app" },
    create: {
      email: "demo@virtualoffice.app",
      name: "Demo Founder",
      passwordHash,
    },
    update: { passwordHash },
  });

  const org = await prisma.organization.upsert({
    where: { slug: "demo-office" },
    create: {
      name: "Demo Ecosystem Office",
      slug: "demo-office",
      description: "A sample office hosting multiple startups",
    },
    update: {},
  });

  await prisma.organizationMember.upsert({
    where: { organizationId_userId: { organizationId: org.id, userId: user.id } },
    create: { organizationId: org.id, userId: user.id, role: "OWNER" },
    update: {},
  });

  const startup = await prisma.startup.upsert({
    where: { organizationId_slug: { organizationId: org.id, slug: "acme" } },
    create: {
      organizationId: org.id,
      name: "Acme Startup",
      slug: "acme",
      description: "Demo startup on the platform",
    },
    update: {},
  });

  await prisma.startupMember.upsert({
    where: { startupId_userId: { startupId: startup.id, userId: user.id } },
    create: { startupId: startup.id, userId: user.id, role: "OWNER" },
    update: {},
  });

  const member2 = await prisma.user.upsert({
    where: { email: "member@virtualoffice.app" },
    create: {
      email: "member@virtualoffice.app",
      name: "Demo Member",
      passwordHash,
    },
    update: { passwordHash },
  });

  await prisma.startupMember.upsert({
    where: { startupId_userId: { startupId: startup.id, userId: member2.id } },
    create: { startupId: startup.id, userId: member2.id, role: "MEMBER" },
    update: {},
  });

  await prisma.standupConfig.upsert({
    where: { startupId: startup.id },
    create: {
      startupId: startup.id,
      timezone: "Asia/Kolkata",
      submitByHour: 10,
      submitByMinute: 30,
      graceMinutes: 15,
    },
    update: {},
  });

  await prisma.discordConfig.upsert({
    where: { startupId: startup.id },
    create: {
      startupId: startup.id,
      guildId: "demo-guild",
      workingChannelIds: JSON.stringify(["working-1"]),
      awayChannelIds: JSON.stringify(["away-1"]),
    },
    update: {},
  });

  for (const type of [
    IntegrationType.DISCORD,
    IntegrationType.GITHUB,
    IntegrationType.JIRA,
  ]) {
    await prisma.integrationConnection.upsert({
      where: { startupId_type: { startupId: startup.id, type } },
      create: {
        startupId: startup.id,
        type,
        status: IntegrationStatus.DISCONNECTED,
      },
      update: {},
    });
  }

  const today = new Date().toISOString().slice(0, 10);
  await prisma.standupSubmission.upsert({
    where: {
      startupId_userId_date: {
        startupId: startup.id,
        userId: user.id,
        date: today,
      },
    },
    create: {
      startupId: startup.id,
      userId: user.id,
      date: today,
      yesterday: "Shipped auth and tenancy",
      today: "Wire Discord presence and GitHub wrapper",
      blockers: "Waiting on Discord bot token for prod",
      status: "SUBMITTED",
      submittedAt: new Date(),
    },
    update: {},
  });

  await prisma.presenceState.upsert({
    where: { startupId_userId: { startupId: startup.id, userId: user.id } },
    create: {
      startupId: startup.id,
      userId: user.id,
      status: PresenceStatus.AVAILABLE,
      channelName: "Working Room",
    },
    update: {},
  });

  await prisma.presenceState.upsert({
    where: { startupId_userId: { startupId: startup.id, userId: member2.id } },
    create: {
      startupId: startup.id,
      userId: member2.id,
      status: PresenceStatus.OFFLINE,
    },
    update: {},
  });

  await prisma.externalEntityCache.upsert({
    where: {
      startupId_provider_externalId: {
        startupId: startup.id,
        provider: IntegrationType.GITHUB,
        externalId: "dashboard-summary",
      },
    },
    create: {
      startupId: startup.id,
      provider: IntegrationType.GITHUB,
      externalId: "dashboard-summary",
      entityType: "summary",
      payload: JSON.stringify({
        prs: [
          {
            id: 1,
            title: "feat: standup deadline enforcement",
            url: "https://github.com/demo/repo/pull/1",
            repo: "demo/repo",
            state: "open",
            author: "demo-founder",
            updatedAt: new Date().toISOString(),
          },
        ],
        reviews: [],
        activity: [],
      }),
    },
    update: {},
  });

  await prisma.externalEntityCache.upsert({
    where: {
      startupId_provider_externalId: {
        startupId: startup.id,
        provider: IntegrationType.JIRA,
        externalId: "dashboard-summary",
      },
    },
    create: {
      startupId: startup.id,
      provider: IntegrationType.JIRA,
      externalId: "dashboard-summary",
      entityType: "summary",
      payload: JSON.stringify({
        issues: [
          {
            id: "1",
            key: "ACME-1",
            summary: "Implement office floor UI",
            status: "In Progress",
            priority: "High",
            url: "https://demo.atlassian.net/browse/ACME-1",
          },
          {
            id: "2",
            key: "ACME-2",
            summary: "Jira webhook handler",
            status: "To Do",
            priority: "Medium",
            url: "https://demo.atlassian.net/browse/ACME-2",
          },
        ],
        board: [
          {
            status: "In Progress",
            items: [
              {
                key: "ACME-1",
                summary: "Implement office floor UI",
                priority: "High",
                url: "https://demo.atlassian.net/browse/ACME-1",
              },
            ],
          },
          {
            status: "To Do",
            items: [
              {
                key: "ACME-2",
                summary: "Jira webhook handler",
                priority: "Medium",
                url: "https://demo.atlassian.net/browse/ACME-2",
              },
            ],
          },
        ],
        siteUrl: "https://demo.atlassian.net",
      }),
    },
    update: {},
  });

  console.log("Seed complete:");
  console.log("  demo@virtualoffice.app / demo1234");
  console.log("  member@virtualoffice.app / demo1234");
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e);
    prisma.$disconnect();
    process.exit(1);
  });
