import Link from "next/link";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Brand } from "./brand";
import { GlobalSearch } from "./global-search";
import { newInvoiceHref } from "./navigation";

export function Topbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-border bg-surface/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 lg:flex-row lg:items-center lg:justify-between lg:gap-6 lg:px-8">
        <div className="lg:hidden">
          <Brand />
        </div>
        <GlobalSearch />
        <Button asChild size="default" className="hidden lg:inline-flex">
          <Link href={newInvoiceHref}>
            <Plus aria-hidden />
            Nieuwe factuur
          </Link>
        </Button>
      </div>
    </header>
  );
}
