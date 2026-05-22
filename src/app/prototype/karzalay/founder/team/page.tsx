import { KarzalaySubpageStub } from "@/components/prototype/karzalay-subpage-stub";

export default function FounderTeamPage() {
  return (
    <KarzalaySubpageStub
      pageTitle="Team"
      purpose="See everyone in the company wing — presence, standup, role. Not where you assign work (that's Work)."
      founderDoes={[
        "See who is online / away / offline",
        "See standup done / late / missed per person",
        "Open a person → profile (later: member dashboard preview)",
        "Promote to Lead (can assign work to others)",
      ]}
      zones={[
        {
          id: "WF-T1",
          title: "Team list + filters",
          description: "Table: Name, Role, Status, Standup, Work score. Filter: All / Engineering / Design",
        },
        {
          id: "WF-T2",
          title: "Office floor (optional tab)",
          description: "Same data as list but visual grid — Discord voice = at desk",
        },
        {
          id: "WF-T3",
          title: "Member row actions",
          description: "Click row → side panel: View activity, Message (future), Set as Lead, Remove",
        },
      ]}
    />
  );
}
