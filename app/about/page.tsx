import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/page-header";
import WhyChooseUs from "@/components/why-choose-us";
import AwardsCertifications from "@/components/awards-certifications";
import Stats from "@/components/stats";
import CtaSection from "@/components/cta-section";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${siteConfig.name} — our story, our coaches, and why members stay for years.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title="Built Around Real Progress"
        description="We started this gym around one idea: results come from real coaching, not gimmicks."
      />

      <section className="bg-white py-24">
        <div className="container grid gap-16 lg:grid-cols-2 lg:items-center">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-card">
            <Image
              src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=1200&auto=format&fit=crop"
              alt="Members training on the gym floor"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div>
            <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-royal/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-royal">
              Our Story
            </span>
            <h2 className="font-heading text-4xl font-bold tracking-tight text-ink sm:text-5xl">
              A Gym Built By People Who Actually Train
            </h2>
            <p className="mt-6 text-muted">
              {siteConfig.name} opened with a simple goal — build a gym where the coaching is
              real, the equipment is maintained, and members are treated like people working
              toward something, not just numbers on a membership spreadsheet.
            </p>
            <p className="mt-4 text-muted">
              Today, our coaches work with beginners taking their first step and competitive
              athletes chasing personal records — same attention, same standard, every time.
              We keep our community small enough to know your name and structured enough to
              actually get you results.
            </p>
          </div>
        </div>
      </section>

      <WhyChooseUs />
      <AwardsCertifications />
      <Stats />
      <CtaSection />
    </>
  );
}
