import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { getActiveStartupContext } from "@/lib/session";
import { isKarzalayStartupSlug } from "@/lib/karzalay";
import { Sidebar } from "@/components/dashboard/sidebar";
import { AuthSessionProvider } from "@/components/providers/session-provider";
import { signOut } from "@/lib/auth";
import { Button } from "@/components/ui/button";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const ctx = await getActiveStartupContext(session.user.id);
  if (!ctx) redirect("/onboarding");

  return (
    <AuthSessionProvider>
      <div className="flex min-h-screen bg-zinc-100">
        <Sidebar
          startupName={ctx.startup.name}
          orgName={ctx.organization.name}
          isKarzalayHq={isKarzalayStartupSlug(ctx.startup.slug)}
        />
        <div className="flex flex-1 flex-col">
          <header className="flex items-center justify-between border-b border-zinc-200 bg-white px-6 py-3">
            <p className="text-sm text-zinc-500">
              Signed in as <span className="font-medium text-zinc-900">{session.user.name}</span>
            </p>
            <form
              action={async () => {
                "use server";
                await signOut({ redirectTo: "/" });
              }}
            >
              <Button type="submit" variant="ghost" size="sm">
                Sign out
              </Button>
            </form>
          </header>
          <main className="flex-1 overflow-auto p-6">{children}</main>
        </div>
      </div>
    </AuthSessionProvider>
  );
}
