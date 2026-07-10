"use client";

import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { awards } from "@/lib/data";

export default function AwardsCertifications() {
  return (
    <section className="border-y border-border bg-section py-16">
      <div className="container">
        <p className="mb-8 text-center text-xs font-semibold uppercase tracking-widest text-muted">
          Awards &amp; Certifications
        </p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {awards.map((a, i) => (
            <motion.div
              key={a.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="flex items-center gap-4 rounded-2xl border border-border bg-white p-5 shadow-soft"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent-dark">
                <Award size={22} />
              </span>
              <div>
                <p className="font-heading text-sm font-bold text-ink">{a.title}</p>
                <p className="text-xs text-muted">
                  {a.org} · {a.year}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
