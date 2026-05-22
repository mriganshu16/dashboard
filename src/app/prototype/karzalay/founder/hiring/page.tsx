import { KarzalaySubpageStub } from "@/components/prototype/karzalay-subpage-stub";

export default function FounderHiringPage() {
  return (
    <KarzalaySubpageStub
      pageTitle="Hiring"
      purpose="Growth tier+: post roles, review applicants. When hired, they get member login + layout set by founder."
      founderDoes={[
        "Post a role (title, skills, paid/unpaid, capacity)",
        "Review applications in pipeline: Applied → Interview → Offer",
        "Send offer → creates member account + assigns member dashboard template",
      ]}
      zones={[
        {
          id: "WF-H1",
          title: "Post role CTA",
          description: "Free tier: disabled with upsell to Growth Office",
        },
        {
          id: "WF-H2",
          title: "Pipeline board",
          description: "Columns by stage. Cards = candidates",
        },
        {
          id: "WF-H3",
          title: "Hire → onboarding",
          description: "On accept: invite email, pick member layout preset (Engineer / Design / Ops)",
        },
      ]}
    />
  );
}
