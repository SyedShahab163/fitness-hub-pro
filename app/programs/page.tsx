import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import ProgramsSection from "@/components/programs-section";
import ClassSchedule from "@/components/class-schedule";
import CtaSection from "@/components/cta-section";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Programs",
  description: `Explore every training program available at ${siteConfig.name} — from weight loss to strength and personal training.`,
};

export default function ProgramsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Training"
        title="Programs For Every Goal"
        description="Whichever goal you're chasing, there's a program designed to get you there."
      />
      <ProgramsSection eyebrow="All Programs" title="Explore Our Full Lineup" />
      <ClassSchedule />
      <CtaSection />
    </>
  );
}
