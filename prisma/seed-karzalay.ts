import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { KARZALAY_PRODUCTION_SPRINT } from "./karzalay-sprint-tasks";

const prisma = new PrismaClient();

async function main() {
  const hash = await bcrypt.hash("karzalay123", 10);
  const builderHash = await bcrypt.hash("builder123", 10);
  const builderEmail = process.env.KARZALAY_BUILDER_EMAIL?.trim().toLowerCase();

  const org = await prisma.organization.upsert({
    where: { slug: "karzalay" },
    create: {
      name: "Karzalay",
      slug: "karzalay",
      description: "The simulated startup city — we dogfood our own office product",
    },
    update: {},
  });

  const startup = await prisma.startup.upsert({
    where: { organizationId_slug: { organizationId: org.id, slug: "karzalay-hq" } },
    create: {
      organizationId: org.id,
      name: "Karzalay HQ",
      slug: "karzalay-hq",
      description: "We build the city — dogfood our own virtual office",
    },
    update: {},
  });

  const founder = await prisma.user.upsert({
    where: { email: "founder@karzalay.io" },
    create: {
      email: "founder@karzalay.io",
      name: "Auto (AI Founder)",
      passwordHash: hash,
      platformRole: "PLATFORM_ADMIN",
    },
    update: { name: "Auto (AI Founder)", platformRole: "PLATFORM_ADMIN" },
  });

  const builder = await prisma.user.upsert({
    where: { email: "builder@karzalay.io" },
    create: {
      email: "builder@karzalay.io",
      name: "Demo Builder",
      passwordHash: builderHash,
    },
    update: {},
  });

  const dbHint = process.env.DATABASE_URL?.startsWith("file:")
    ? "SQLite (local dev.db)"
    : process.env.DATABASE_URL?.includes("neon")
      ? "Neon Postgres"
      : "Postgres/other";

  let assignee = builder;
  if (builderEmail) {
    let productionBuilder = await prisma.user.findUnique({
      where: { email: builderEmail },
    });
    if (!productionBuilder) {
      const candidates = await prisma.user.findMany({
        where: { email: { contains: builderEmail.split("@")[0] } },
      });
      productionBuilder =
        candidates.find((u) => u.email.toLowerCase() === builderEmail) ?? null;
    }
    if (productionBuilder) {
      assignee = productionBuilder;
      await prisma.startupMember.upsert({
        where: {
          startupId_userId: { startupId: startup.id, userId: productionBuilder.id },
        },
        create: {
          startupId: startup.id,
          userId: productionBuilder.id,
          role: "MEMBER",
        },
        update: {},
      });
      console.log(`  Tasks assigned to: ${productionBuilder.email}`);
    } else {
      console.log(
        `  Note: ${builderEmail} not in this database (${dbHint}).`,
      );
      console.log(
        `  → Join at /karzalay/join on THIS environment, then run:`,
      );
      console.log(
        `     KARZALAY_BUILDER_EMAIL="${builderEmail}" npm run db:assign-tasks`,
      );
    }
  }

  await prisma.organizationMember.upsert({
    where: { organizationId_userId: { organizationId: org.id, userId: founder.id } },
    create: { organizationId: org.id, userId: founder.id, role: "OWNER" },
    update: {},
  });

  await prisma.startupMember.upsert({
    where: { startupId_userId: { startupId: startup.id, userId: founder.id } },
    create: { startupId: startup.id, userId: founder.id, role: "OWNER" },
    update: {},
  });

  await prisma.startupMember.upsert({
    where: { startupId_userId: { startupId: startup.id, userId: builder.id } },
    create: { startupId: startup.id, userId: builder.id, role: "MEMBER" },
    update: {},
  });

  await prisma.standupConfig.upsert({
    where: { startupId: startup.id },
    create: {
      startupId: startup.id,
      timezone: "Asia/Kolkata",
      submitByHour: 10,
      submitByMinute: 30,
    },
    update: {},
  });

  for (const type of ["DISCORD", "GITHUB", "JIRA"]) {
    await prisma.integrationConnection.upsert({
      where: { startupId_type: { startupId: startup.id, type } },
      create: { startupId: startup.id, type, status: "DISCONNECTED" },
      update: {},
    });
  }

  await prisma.workAssignment.deleteMany({ where: { startupId: startup.id } });

  for (const t of KARZALAY_PRODUCTION_SPRINT) {
    await prisma.workAssignment.create({
      data: {
        startupId: startup.id,
        assigneeId: assignee.id,
        assignerId: founder.id,
        dayNumber: t.day,
        orderIndex: t.order,
        title: t.title,
        description: t.description,
        taskType: t.taskType,
        docPath: t.docPath,
        status: "TODO",
      },
    });
  }

  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? process.env.AUTH_URL ?? "http://localhost:3000";

  console.log("\nKarzalay HQ seeded.");
  console.log(`  Database: ${dbHint}`);
  console.log(`  App URL: ${appUrl}`);
  console.log("  Founder: founder@karzalay.io / karzalay123  → /karzalay/hq");
  console.log("  Demo:    builder@karzalay.io / builder123   → /karzalay/me");
  console.log(`  Join:    ${appUrl}/karzalay/join  (invite: KARZALAY-BUILD)`);
  console.log(`  Office:  ${appUrl}/dashboard`);
  console.log(`  Tasks:   ${KARZALAY_PRODUCTION_SPRINT.length} sprint items for ${assignee.email}`);
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e);
    prisma.$disconnect();
    process.exit(1);
  });
