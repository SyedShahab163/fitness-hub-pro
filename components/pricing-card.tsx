"use client";

import { motion } from "framer-motion";
import { Check, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { MembershipPlan } from "@/types";
import { cn } from "@/lib/utils";

export function PricingCard({ plan, index = 0 }: { plan: MembershipPlan; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: index * 0.12 }}
      whileHover={{ y: -8 }}
      className={cn(
        "relative flex flex-col rounded-2xl border p-8",
        plan.recommended
          ? "border-royal bg-white shadow-card-hover lg:-translate-y-4"
          : "border-border bg-white shadow-soft"
      )}
    >
      {plan.recommended && (
        <span className="absolute -top-4 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full bg-brand-gradient px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-white">
          <Star size={12} className="fill-white" /> Most Popular
        </span>
      )}

      <h3 className="font-heading text-2xl font-bold text-ink">{plan.name}</h3>
      <p className="mt-1 text-sm text-muted">{plan.description}</p>

      <div className="my-6 flex items-end gap-1">
        <span className="font-heading text-5xl font-bold text-ink">${plan.price}</span>
        <span className="pb-1 text-muted">{plan.period}</span>
      </div>

      <ul className="mb-8 flex flex-1 flex-col gap-3">
        {plan.features.map((f) => (
          <li key={f} className="flex items-start gap-2 text-sm text-muted">
            <Check size={16} className="mt-0.5 shrink-0 text-emerald" />
            {f}
          </li>
        ))}
      </ul>

      <Button
        variant={plan.recommended ? "primary" : "secondary"}
        className="w-full"
        onClick={() => (window.location.href = "/contact")}
      >
        Choose {plan.name}
      </Button>
    </motion.div>
  );
}
