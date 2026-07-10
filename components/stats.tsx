"use client";

import { motion } from "framer-motion";
import { stats } from "@/lib/data";
import { AnimatedCounter } from "@/components/ui/animated-counter";

export default function Stats() {
  return (
    <section className="relative overflow-hidden bg-brand-gradient py-16 md:py-20">
      <div className="container relative grid grid-cols-2 gap-8 md:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="text-center"
          >
            <div className="font-heading text-4xl font-bold text-white md:text-6xl">
              <AnimatedCounter value={s.value} suffix={s.suffix} decimals={s.suffix === "★" ? 1 : 0} />
            </div>
            <p className="mt-2 text-sm font-medium uppercase tracking-widest text-white/80 md:text-base">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
