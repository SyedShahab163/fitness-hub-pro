"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, User } from "lucide-react";
import { SectionTitle } from "@/components/ui/section-title";
import { classSchedule } from "@/lib/data";

export default function ClassSchedule() {
  const [activeDay, setActiveDay] = useState(0);
  const day = classSchedule[activeDay];

  return (
    <section className="bg-section py-24">
      <div className="container">
        <SectionTitle eyebrow="Class Schedule" title="Plan Your Week" description="Drop in on any class — no separate booking needed for members." />

        <div className="mx-auto max-w-3xl">
          <div className="mb-8 flex flex-wrap justify-center gap-2">
            {classSchedule.map((d, i) => (
              <button
                key={d.day}
                onClick={() => setActiveDay(i)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                  activeDay === i ? "bg-brand-gradient text-white shadow-soft" : "border border-border bg-white text-muted hover:border-royal hover:text-royal"
                }`}
              >
                {d.day.slice(0, 3)}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeDay}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="space-y-3"
            >
              <h3 className="mb-4 font-heading text-xl font-bold text-ink">{day.day}</h3>
              {day.classes.map((c) => (
                <div
                  key={c.time + c.name}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-white p-5 shadow-soft transition-shadow hover:shadow-card-hover"
                >
                  <div className="flex items-center gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-royal/10 text-royal">
                      <Clock size={18} />
                    </span>
                    <div>
                      <p className="font-heading font-bold text-ink">{c.name}</p>
                      <p className="flex items-center gap-1 text-xs text-muted">
                        <User size={12} /> {c.trainer}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-section px-3 py-1.5 text-sm font-semibold text-ink">{c.time}</span>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
