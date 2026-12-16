import type { Metadata } from "next";
import { FileText } from "lucide-react";
import { ComingSoon } from "@/components/shared/coming-soon";
import { PageHeader } from "@/components/shared/page-header";

export const metadata: Metadata = { title: "Facturen" };

export default function Page() {
  return (
    <>
      <PageHeader title="Facturen" description="Al je facturen op één plek." />
      <ComingSoon
        icon={FileText}
        title="Facturen volgen in een volgende stap"
        description="Hier komt het overzicht van concept- en definitieve facturen."
      />
    </>
  );
}
