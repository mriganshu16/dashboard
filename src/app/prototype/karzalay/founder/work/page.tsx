import { KarzalaySubpageStub } from "@/components/prototype/karzalay-subpage-stub";

export default function FounderWorkPage() {
  return (
    <KarzalaySubpageStub
      pageTitle="Work"
      purpose="Assign and track work. Founder can assign directly OR assign to a Lead who breaks it down."
      founderDoes={[
        "Create task (title, description, link to Jira optional)",
        "Assign to: specific member OR to a Lead (delegation)",
        "See board: To do / In progress / Done",
        "See linked GitHub PRs on tasks (wrapper)",
      ]}
      zones={[
        {
          id: "WF-W1",
          title: "Assign work button → modal",
          description: "Fields: Title, Assignee (dropdown) OR Assign to lead (checkbox), Due date, Priority",
          content: (
            <div className="rounded border border-zinc-700 p-4 text-sm text-zinc-400">
              <p className="font-medium text-white">Modal: New assignment</p>
              <p className="mt-2">○ Assign to member: [ Arjun ▼ ]</p>
              <p>○ Assign to lead (they distribute): [ Meera ▼ ]</p>
              <p className="mt-2 text-xs">If lead selected, task appears on lead&apos;s member dashboard as &quot;Team queue&quot;</p>
            </div>
          ),
        },
        {
          id: "WF-W2",
          title: "Work board",
          description: "Kanban columns. Cards show assignee avatar + Jira key if synced",
        },
        {
          id: "WF-W3",
          title: "Open in Jira / GitHub",
          description: "Deep link on each card — hub tracks, Jira/GitHub remain source of truth",
        },
      ]}
    />
  );
}
