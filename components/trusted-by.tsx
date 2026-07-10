"use client";

import { motion } from "framer-motion";
import { partnerBrands } from "@/lib/data";

export default function TrustedBy() {
  return (
    <section className="border-y border-border bg-white py-10">
      <div className="container">
        <p className="mb-6 text-center text-xs font-semibold uppercase tracking-widest text-muted">
          Trusted &amp; Featured By
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
          {partnerBrands.map((b, i) => (
            <motion.span
              key={b}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="font-heading text-lg font-bold text-slate-300 transition-colors hover:text-slate-400"
            >
              {b}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}
