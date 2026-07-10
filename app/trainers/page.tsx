import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/page-header";
import CtaSection from "@/components/cta-section";
import { trainers } from "@/lib/data";
import { siteConfig } from "@/lib/site-config";
import { Instagram } from "lucide-react";

export const metadata: Metadata = {
  title: "Personal Trainers",
  description: `Meet the certified coaching team at ${siteConfig.name}.`,
};

export default function TrainersPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Team"
        title="Meet Your Coaches"
        description="Certified, experienced, and genuinely invested in your progress."
      />

      <section className="bg-white py-24">
        <div className="container grid gap-10 md:grid-cols-2">
          {trainers.map((t) => (
            <div key={t.id} className="flex gap-6 rounded-2xl border border-border bg-section p-6 shadow-soft">
              <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-2xl">
                <Image src={t.image} alt={t.name} fill className="object-cover" sizes="128px" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-royal">{t.role}</p>
                <h3 className="mt-1 font-heading text-xl font-bold text-ink">{t.name}</h3>
                <p className="text-sm text-muted">
                  {t.experience} · {t.specialty}
                </p>
                <p className="mt-3 text-sm text-muted">{t.bio}</p>
                {t.social.instagram && (
                  <a
                    href={t.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${t.name} on Instagram`}
                    className="mt-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-royal shadow-soft transition-colors hover:bg-royal hover:text-white"
                  >
                    <Instagram size={16} />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <CtaSection />
    </>
  );
}
