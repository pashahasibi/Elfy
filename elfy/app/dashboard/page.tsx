import type { Metadata } from "next";
import Link from "next/link";
import { Plus } from "lucide-react";
import { newInvoiceHref } from "@/components/layout/navigation";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = { title: "Dashboard" };

const sections = [
  {
    title: "Openstaande facturen",
    text: "Verschijnt hier zodra facturen kunnen worden gemaakt.",
  },
  {
    title: "Opvolging vandaag",
    text: "Verschijnt hier zodra opvolgacties beschikbaar zijn.",
  },
  {
    title: "Recente activiteit",
    text: "Verschijnt hier zodra er activiteit is om te tonen.",
  },
];

export default function DashboardPage() {
  return (
    <>
      <PageHeader
        title="Dashboard"
        description="Wat moet er vandaag gebeuren?"
      />
      <Card className="mb-6 flex flex-col gap-4 border-primary/20 bg-primary-soft p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold">Nieuwe factuur</h2>
          <p className="mt-1 text-sm text-muted">
            Begin direct met factureren. Klant- en voertuiggegevens vul je in
            wat bekend is.
          </p>
        </div>
        <Button asChild size="default" className="shrink-0">
          <Link href={newInvoiceHref}>
            <Plus aria-hidden />
            Nieuwe factuur
          </Link>
        </Button>
      </Card>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {sections.map(({ title, text }) => (
          <Card key={title} className="p-5">
            <h2 className="text-sm font-semibold">{title}</h2>
            <p className="mt-3 text-sm text-muted">{text}</p>
          </Card>
        ))}
      </div>
    </>
  );
}
