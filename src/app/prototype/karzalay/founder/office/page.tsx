import { KarzalaySubpageStub } from "@/components/prototype/karzalay-subpage-stub";

export default function FounderOfficePage() {
  return (
    <KarzalaySubpageStub
      pageTitle="Office"
      purpose="Connect the virtual office infrastructure — Discord, GitHub, Jira. Tier defines what's available."
      founderDoes={[
        "Connect integrations (wizard)",
        "Map Discord voice channels = working / away",
        "Select GitHub repos + Jira project",
      ]}
      zones={[
        { id: "WF-O1", title: "Integration cards", description: "Discord, GitHub, Jira — status + Connect" },
        { id: "WF-O2", title: "Standup schedule", description: "Timezone, submit-by time (links to config)" },
        { id: "WF-O3", title: "Tier upsell", description: "Free tier sees locked Hiring + Reports with upgrade CTA" },
      ]}
    />
  );
}
