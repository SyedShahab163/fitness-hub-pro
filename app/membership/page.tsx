import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import MembershipSection from "@/components/membership-section";
import MembershipComparison from "@/components/membership-comparison";
import PtPackages from "@/components/pt-packages";
import FaqSection from "@/components/faq-section";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Membership Plans",
  description: `Simple, honest membership pricing at ${siteConfig.name}. No hidden fees, cancel anytime.`,
};

export default function MembershipPage() {
  return (
    <>
      <PageHeader eyebrow="Membership" title="Plans For Every Goal" description="No hidden fees. Cancel or upgrade anytime." />
      <MembershipSection />
      <MembershipComparison />
      <PtPackages />
      <FaqSection />
    </>
  );
}
