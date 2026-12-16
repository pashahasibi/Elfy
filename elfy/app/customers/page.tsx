import type { Metadata } from "next";
import { Users } from "lucide-react";
import { ComingSoon } from "@/components/shared/coming-soon";
import { PageHeader } from "@/components/shared/page-header";

export const metadata: Metadata = { title: "Klanten" };

export default function Page() {
  return (
    <>
      <PageHeader
        title="Klanten"
        description="Alle bekende klanten van de garage."
      />
      <ComingSoon
        icon={Users}
        title="Klantenbeheer volgt in een volgende stap"
        description="Hier kun je straks klanten toevoegen, zoeken en aanvullen."
      />
    </>
  );
}
