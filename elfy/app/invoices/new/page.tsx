import type { Metadata } from "next";
import { FileText } from "lucide-react";
import { ComingSoon } from "@/components/shared/coming-soon";
import { PageHeader } from "@/components/shared/page-header";

export const metadata: Metadata = { title: "Nieuwe factuur" };

export default function Page() {
  return (
    <>
      <PageHeader
        title="Nieuwe factuur"
        description="Begin direct, vul alleen in wat bekend is."
      />
      <ComingSoon
        icon={FileText}
        title="Het factuurformulier volgt in een volgende stap"
        description="Eerst bouwen we klanten- en voertuigbeheer, daarna het factuurformulier."
      />
    </>
  );
}
