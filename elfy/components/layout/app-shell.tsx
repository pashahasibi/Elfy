"use client";

import { usePathname } from "next/navigation";
import { MobileNav } from "./mobile-nav";
import { Sidebar } from "./sidebar";
import { Topbar } from "./topbar";

/** Basislayout: zijbalk (tablet/desktop), zoekbalk bovenin, onderbalk (mobiel). */
export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  if (pathname.startsWith("/auth")) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-dvh md:pl-56 lg:pl-64">
      <Sidebar />
      <Topbar />
      <main className="mx-auto w-full max-w-6xl px-4 py-6 pb-24 md:px-6 md:py-7 md:pb-10 lg:px-8 lg:py-8">
        {children}
      </main>
      <MobileNav />
    </div>
  );
}
