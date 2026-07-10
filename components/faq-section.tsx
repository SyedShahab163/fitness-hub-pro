"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { SectionTitle } from "@/components/ui/section-title";
import { faqs } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function FaqSection() {
  const [open, setOpen] = useState<string | null>(faqs[0]?.id ?? null);

  return (
    <section className="bg-white py-24">
      <div className="container max-w-3xl">
        <SectionTitle eyebrow="FAQ" title="Common Questions" description="Everything you need to know before joining." />

        <div className="space-y-3">
          {faqs.map((faq) => {
            const isOpen = open === faq.id;
            return (
              <div key={faq.id} className="overflow-hidden rounded-2xl border border-border bg-section">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : faq.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-heading text-base font-bold text-ink md:text-lg">{faq.question}</span>
                  <span className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white shadow-soft transition-transform", isOpen && "rotate-45")}>
                    <Plus size={16} className="text-royal" />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-5 text-sm text-muted">{faq.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
