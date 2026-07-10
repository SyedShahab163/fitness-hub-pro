import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import TestimonialsSection from "@/components/testimonials-section";
import GoogleReviews from "@/components/google-reviews";
import Transformations from "@/components/transformations";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Testimonials",
  description: `Real reviews and results from ${siteConfig.name} members.`,
};

export default function TestimonialsPage() {
  return (
    <>
      <PageHeader eyebrow="Testimonials" title="What Our Members Say" />
      <TestimonialsSection />
      <GoogleReviews />
      <Transformations />
    </>
  );
}
