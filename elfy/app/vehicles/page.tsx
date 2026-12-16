import type { Metadata } from "next";
import { Car } from "lucide-react";
import { ComingSoon } from "@/components/shared/coming-soon";
import { PageHeader } from "@/components/shared/page-header";

export const metadata: Metadata = { title: "Voertuigen" };

export default function Page() {
  return (
    <>
      <PageHeader
        title="Voertuigen"
        description="Alle voertuigen die bij de garage bekend zijn."
      />
      <ComingSoon
        icon={Car}
        title="Voertuigbeheer volgt in een volgende stap"
        description="Hier kun je straks voertuigen zoeken op kenteken en hun historie bekijken."
      />
    </>
  );
}
