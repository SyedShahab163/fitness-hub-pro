"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SectionTitle } from "@/components/ui/section-title";
import { transformations } from "@/lib/data";

export default function Transformations() {
  return (
    <section className="bg-white py-24">
      <div className="container">
        <SectionTitle eyebrow="Real Results" title="Client Transformations" description="Consistent coaching, real change." />
        <div className="grid gap-8 md:grid-cols-3">
          {transformations.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="overflow-hidden rounded-2xl border border-border shadow-soft"
            >
              <div className="relative grid grid-cols-2">
                <div className="relative aspect-square">
                  <Image src={t.beforeImage} alt={`${t.name} before`} fill className="object-cover grayscale" sizes="200px" />
                  <span className="absolute bottom-2 left-2 rounded-full bg-ink/70 px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-white">
                    Before
                  </span>
                </div>
                <div className="relative aspect-square">
                  <Image src={t.afterImage} alt={`${t.name} after`} fill className="object-cover" sizes="200px" />
                  <span className="absolute bottom-2 right-2 rounded-full bg-emerald px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-white">
                    After
                  </span>
                </div>
                <ArrowRight
                  size={28}
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white p-1.5 text-royal shadow-soft"
                />
              </div>
              <div className="p-5">
                <h3 className="font-heading text-lg font-bold text-ink">{t.name}</h3>
                <p className="text-sm text-muted">
                  {t.result} · {t.duration}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
