"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { isActive, navItems, newInvoiceHref } from "./navigation";

/**
 * Onderste navigatiebalk voor mobiel (< md), met een pil-indicator om de actieve
 * tab en 'Nieuwe factuur' als centrale actie.
 */
export function MobileNav() {
  const pathname = usePathname();
  const [home, invoices, customers, vehicles] = navItems;
  const left = [home, invoices];
  const right = [customers, vehicles];

  const renderItem = ({
    href,
    shortLabel,
    icon: Icon,
  }: (typeof navItems)[number]) => {
    const active = isActive(pathname, href);
    return (
      <li key={href}>
        <Link
          href={href}
          aria-current={active ? "page" : undefined}
          className={cn(
            "group flex h-16 cursor-pointer flex-col items-center justify-end gap-1 pb-2 text-[11px] transition-colors active:scale-95",
            active ? "font-semibold text-primary" : "font-medium text-muted",
          )}
        >
          <span
            className={cn(
              "grid h-7 w-12 place-items-center rounded-full transition-colors",
              active
                ? "bg-primary-soft text-primary ring-1 ring-primary/25"
                : "group-hover:bg-muted-surface group-hover:text-foreground",
            )}
          >
            <Icon className="size-4" aria-hidden />
          </span>
          {shortLabel}
        </Link>
      </li>
    );
  };

  return (
    <nav
      aria-label="Hoofdmenu"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-surface pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <ul className="grid grid-cols-5">
        {left.map(renderItem)}
        <li className="relative">
          <Link
            href={newInvoiceHref}
            className="group flex h-16 cursor-pointer flex-col items-center justify-end pb-2 text-[11px] font-medium text-muted active:scale-95"
            aria-label="Nieuwe factuur"
          >
            <span className="absolute -top-5 left-1/2 grid size-11 -translate-x-1/2 place-items-center rounded-full bg-primary text-primary-foreground shadow-md ring-4 ring-surface transition-all group-hover:bg-primary-hover group-hover:shadow-lg">
              <Plus className="size-5" aria-hidden />
            </span>
            <span>Nieuw</span>
          </Link>
        </li>
        {right.map(renderItem)}
      </ul>
    </nav>
  );
}
