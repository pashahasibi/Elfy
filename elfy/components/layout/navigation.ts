import {
  Car,
  FileText,
  LayoutDashboard,
  Users,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  href: string;
  label: string;
  /** Kortere naam voor de smalle mobiele navigatiebalk. */
  shortLabel: string;
  icon: LucideIcon;
}

export const navItems: NavItem[] = [
  {
    href: "/dashboard",
    label: "Dashboard",
    shortLabel: "Home",
    icon: LayoutDashboard,
  },
  {
    href: "/invoices",
    label: "Facturen",
    shortLabel: "Facturen",
    icon: FileText,
  },
  {
    href: "/customers",
    label: "Klanten",
    shortLabel: "Klanten",
    icon: Users,
  },
  {
    href: "/vehicles",
    label: "Voertuigen",
    shortLabel: "Auto’s",
    icon: Car,
  },
];

export const newInvoiceHref = "/invoices/new";

/** Een menu-item is actief op zijn eigen pagina en op alle subpagina's. */
export function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}
