"use client";

import { motion } from "framer-motion";
import { Check, X, Minus } from "lucide-react";
import { SectionTitle } from "@/components/ui/section-title";
import { membershipComparison } from "@/lib/data";

function Cell({ value }: { value: boolean | string }) {
  if (value === true) return <Check size={18} className="mx-auto text-emerald" />;
  if (value === false) return <X size={18} className="mx-auto text-slate-300" />;
  return <span className="text-sm font-semibold text-ink">{value}</span>;
}

export default function MembershipComparison() {
  return (
    <section className="bg-white py-24">
      <div className="container">
        <SectionTitle eyebrow="Compare Plans" title="Find Your Perfect Fit" description="A closer look at exactly what's included in each membership tier." />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-4xl overflow-x-auto rounded-2xl border border-border shadow-premium"
        >
          <table className="w-full min-w-[560px] border-collapse bg-white text-center">
            <thead>
              <tr className="border-b border-border">
                <th className="p-5 text-left font-heading text-base font-bold text-ink">Feature</th>
                <th className="p-5 font-heading text-base font-bold text-ink">Basic</th>
                <th className="p-5 font-heading text-base font-bold text-royal bg-royal/5">Standard</th>
                <th className="p-5 font-heading text-base font-bold text-ink">Premium</th>
              </tr>
            </thead>
            <tbody>
              {membershipComparison.features.map((f, i) => (
                <tr key={f.label} className={i % 2 === 0 ? "bg-section/50" : "bg-white"}>
                  <td className="p-4 text-left text-sm text-muted">{f.label}</td>
                  <td className="p-4"><Cell value={f.basic} /></td>
                  <td className="p-4 bg-royal/5"><Cell value={f.standard} /></td>
                  <td className="p-4"><Cell value={f.premium} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
        <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-xs text-muted">
          <Minus size={12} /> Not sure which plan fits? Reach out and we'll help you decide.
        </p>
      </div>
    </section>
  );
}
