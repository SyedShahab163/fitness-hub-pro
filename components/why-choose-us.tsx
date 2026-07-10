"use client";

import { motion } from "framer-motion";
import { BadgeCheck, Dumbbell, CalendarCheck, UserCheck, Apple, Sparkles, type LucideIcon } from "lucide-react";
import { SectionTitle } from "@/components/ui/section-title";
import { whyChooseUs } from "@/lib/data";

const iconMap: Record<string, LucideIcon> = { BadgeCheck, Dumbbell, CalendarCheck, UserCheck, Apple, Sparkles };
const bgMap = ["bg-royal", "bg-emerald", "bg-accent"];

export default function WhyChooseUs() {
  return (
    <section className="bg-white py-24">
      <div className="container">
        <SectionTitle
          eyebrow="The Difference"
          title="Why Members Choose Us"
          description="Six reasons our members stay for years, not months."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {whyChooseUs.map((item, i) => {
            const Icon = iconMap[item.icon] ?? Sparkles;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
                whileHover={{ y: -6 }}
                className="rounded-2xl border border-border bg-section p-7 transition-shadow hover:shadow-card-hover"
              >
                <span className={`flex h-14 w-14 items-center justify-center rounded-2xl ${bgMap[i % 3]}`}>
                  <Icon size={24} className="text-white" />
                </span>
                <h3 className="mt-5 font-heading text-xl font-bold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm text-muted">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
