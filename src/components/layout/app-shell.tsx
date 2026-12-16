import { MobileNav } from "./mobile-nav";
import { Sidebar } from "./sidebar";
import { Topbar } from "./topbar";

/** Basislayout: zijbalk (desktop), zoekbalk bovenin, onderbalk (mobiel). */
export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh lg:pl-64">
      <Sidebar />
      <Topbar />
      <main className="mx-auto w-full max-w-6xl px-4 py-6 pb-28 lg:px-8 lg:py-8 lg:pb-10">
        {children}
      </main>
      <MobileNav />
    </div>
  );
}
