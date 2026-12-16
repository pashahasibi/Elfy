"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { isActive, navItems, newInvoiceHref } from "./navigation";

/**
 * Onderste navigatiebalk voor telefoon en tablet, met 'Nieuwe factuur'
 * als opvallende middelste actie.
 */
export function MobileNav() {
  const pathname = usePathname();
  const [home, invoices, customers, vehicles] = navItems;
  const left = [home, invoices];
  const right = [customers, vehicles];

  const renderItem = ({ href, shortLabel, icon: Icon }: (typeof navItems)[number]) => {
    const active = isActive(pathname, href);
    return (
      <li key={href}>
        <Link
          href={href}
          aria-current={active ? "page" : undefined}
          className={cn(
            "flex h-14 flex-col items-center justify-center gap-0.5 text-[11px] font-medium",
            active ? "text-primary" : "text-muted",
          )}
        >
          <Icon className="size-5" aria-hidden />
          {shortLabel}
        </Link>
      </li>
    );
  };

  return (
    <nav
      aria-label="Hoofdmenu"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-surface pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <ul className="grid grid-cols-5">
        {left.map(renderItem)}
        <li className="relative">
          <Link
            href={newInvoiceHref}
            className="absolute left-1/2 top-0 grid size-14 -translate-x-1/2 -translate-y-4 place-items-center rounded-full bg-primary text-primary-foreground shadow-lg ring-4 ring-surface"
            aria-label="Nieuwe factuur"
          >
            <Plus className="size-7" aria-hidden />
          </Link>
          <span className="flex h-14 items-end justify-center pb-1.5 text-[11px] font-medium text-muted">
            Nieuw
          </span>
        </li>
        {right.map(renderItem)}
      </ul>
    </nav>
  );
}
