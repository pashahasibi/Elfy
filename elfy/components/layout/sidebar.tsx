"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { LogoutButton } from "@/components/logout-button";
import { Brand } from "./brand";
import { isActive, navItems } from "./navigation";

/** Vaste zijbalk voor tablet en desktop (vanaf md). */
export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-56 flex-col border-r border-border bg-surface md:flex lg:w-64">
      <div className="px-5 py-4">
        <Brand />
      </div>
      <nav aria-label="Hoofdmenu" className="flex-1 px-3">
        <ul className="space-y-1">
          {navItems.map(({ href, label, icon: Icon }) => {
            const active = isActive(pathname, href);
            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex h-9 cursor-pointer items-center gap-3 rounded-full px-3.5 text-sm transition-all duration-150 active:scale-[0.99]",
                    active
                      ? "bg-primary-soft font-semibold text-primary ring-1 ring-primary/25"
                      : "font-medium text-muted hover:bg-muted-surface hover:text-foreground",
                  )}
                >
                  <Icon className="size-4 shrink-0" aria-hidden />
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <div className="border-t border-border p-3">
        <LogoutButton />
      </div>
    </aside>
  );
}
