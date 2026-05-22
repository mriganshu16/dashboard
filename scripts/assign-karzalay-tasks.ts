/**
 * Re-assign all Karzalay HQ sprint tasks to a user by email (after they join).
 * Usage: KARZALAY_BUILDER_EMAIL=you@mail.com npx tsx scripts/assign-karzalay-tasks.ts
 */
import { PrismaClient } from "@prisma/client";
import { seedSprintTasksForUser, getKarzalayFounderId } from "../src/lib/karzalay-assignments";

const prisma = new PrismaClient();

async function main() {
  const email = process.env.KARZALAY_BUILDER_EMAIL?.trim().toLowerCase();
  if (!email) {
    console.error("Set KARZALAY_BUILDER_EMAIL=your@email.com");
    process.exit(1);
  }

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    console.error(`No user with email ${email}. Join at /karzalay/join first.`);
    process.exit(1);
  }

  const startup = await prisma.startup.findFirst({
    where: { slug: "karzalay-hq" },
  });
  if (!startup) {
    console.error("Karzalay HQ not seeded. Run: npm run db:seed-karzalay");
    process.exit(1);
  }

  const founderId = await getKarzalayFounderId();
  if (!founderId) {
    console.error("Founder account missing. Run: npm run db:seed-karzalay");
    process.exit(1);
  }

  await prisma.startupMember.upsert({
    where: { startupId_userId: { startupId: startup.id, userId: user.id } },
    create: { startupId: startup.id, userId: user.id, role: "MEMBER" },
    update: {},
  });

  await seedSprintTasksForUser(startup.id, user.id, founderId, true);

  const { KARZALAY_PRODUCTION_SPRINT } = await import("../prisma/karzalay-sprint-tasks");
  console.log(`Assigned ${KARZALAY_PRODUCTION_SPRINT.length} tasks to ${email}`);
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e);
    prisma.$disconnect();
    process.exit(1);
  });
