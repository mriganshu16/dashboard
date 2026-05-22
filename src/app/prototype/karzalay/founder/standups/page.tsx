import { KarzalaySubpageStub } from "@/components/prototype/karzalay-subpage-stub";

export default function FounderStandupsPage() {
  return (
    <KarzalaySubpageStub
      pageTitle="Standups"
      purpose="Daily ritual oversight — founder doesn't write standup here (members do). Founder watches compliance."
      founderDoes={[
        "See who submitted / late / missed today",
        "Read blockers across team",
        "Nudge people who haven't submitted before deadline",
        "Configure window (time + timezone) in Settings",
      ]}
      zones={[
        { id: "WF-S1", title: "Today's team board", description: "One card per member: yesterday, today, blockers" },
        { id: "WF-S2", title: "Compliance %", description: "This week on-time rate — for founder + future HR report" },
        { id: "WF-S3", title: "Nudge actions", description: "Button per missed person (Discord DM or email — mock)" },
      ]}
    />
  );
}
