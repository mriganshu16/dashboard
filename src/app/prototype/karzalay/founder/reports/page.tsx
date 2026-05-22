import { KarzalaySubpageStub } from "@/components/prototype/karzalay-subpage-stub";
import { WireButton } from "@/components/prototype/wireframe-zone";

export default function FounderReportsPage() {
  return (
    <KarzalaySubpageStub
      pageTitle="Reports"
      purpose="Proof of work for HR/clients — founder generates verification links per member."
      founderDoes={[
        "Generate signed Work Report for a team member",
        "Copy public /verify link to send to external company",
        "See history of issued reports",
      ]}
      zones={[
        {
          id: "WF-R1",
          title: "Issue report",
          description: "Select member + period → Generate",
          content: (
            <WireButton
              label="Preview sample verify page"
              href="/prototype/verify/wr_demo_7f3a9c"
              primary
            />
          ),
        },
        { id: "WF-R2", title: "Issued reports table", description: "Member, date, expires, copy link" },
      ]}
    />
  );
}
