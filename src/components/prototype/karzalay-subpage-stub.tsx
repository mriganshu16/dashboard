import { KarzalayFounderShell } from "@/components/prototype/karzalay-founder-shell";
import { WireZone, WireButton } from "@/components/prototype/wireframe-zone";

export function KarzalaySubpageStub({
  pageTitle,
  purpose,
  founderDoes,
  zones,
  backHref = "/prototype/karzalay/founder",
}: {
  pageTitle: string;
  purpose: string;
  founderDoes: string[];
  zones: Array<{ id: string; title: string; description: string; content?: React.ReactNode }>;
  backHref?: string;
}) {
  return (
    <KarzalayFounderShell pageTitle={pageTitle}>
      <div className="mx-auto max-w-4xl space-y-6">
        <WireZone id="WF-PURPOSE" title="Why this page exists" description={purpose}>
          <ul className="list-inside list-disc text-sm text-zinc-400">
            {founderDoes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </WireZone>
        {zones.map((z) => (
          <WireZone key={z.id} id={z.id} title={z.title} description={z.description}>
            {z.content ?? (
              <div className="h-24 rounded border border-zinc-800 bg-zinc-950/50 flex items-center justify-center text-xs text-zinc-600">
                Content placeholder
              </div>
            )}
          </WireZone>
        ))}
        <WireButton label="← Back to Home" href={backHref} />
      </div>
    </KarzalayFounderShell>
  );
}
