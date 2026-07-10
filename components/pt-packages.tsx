"use client";

import { motion } from "framer-motion";
import { Dumbbell, Star } from "lucide-react";
import { SectionTitle } from "@/components/ui/section-title";
import { Button } from "@/components/ui/button";
import { ptPackages } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function PtPackages() {
  return (
    <section className="bg-section py-24">
      <div className="container">
        <SectionTitle eyebrow="1-on-1 Coaching" title="Personal Training Packages" description="Focused, individual coaching for faster, more consistent results." />

        <div className="grid gap-8 lg:grid-cols-3">
          {ptPackages.map((pkg, i) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              whileHover={{ y: -8 }}
              className={cn(
                "relative flex flex-col rounded-2xl border bg-white p-8",
                pkg.recommended ? "border-royal shadow-premium-hover lg:-translate-y-4" : "border-border shadow-soft"
              )}
            >
              {pkg.recommended && (
                <span className="absolute -top-4 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full bg-brand-gradient px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-white">
                  <Star size={12} className="fill-white" /> Best Value
                </span>
              )}
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-royal/10 text-royal">
                <Dumbbell size={20} />
              </span>
              <h3 className="mt-5 font-heading text-2xl font-bold text-ink">{pkg.name}</h3>
              <p className="mt-1 text-sm text-muted">{pkg.description}</p>
              <div className="my-6 flex items-end gap-1">
                <span className="font-heading text-4xl font-bold text-ink">${pkg.price}</span>
                <span className="pb-1 text-sm text-muted">/ {pkg.sessions} sessions</span>
              </div>
              <ul className="mb-8 flex flex-1 flex-col gap-2.5 text-sm text-muted">
                {pkg.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald" /> {f}
                  </li>
                ))}
              </ul>
              <Button
                variant={pkg.recommended ? "primary" : "secondary"}
                className="w-full"
                onClick={() => (window.location.href = "/contact")}
              >
                Book This Package
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
