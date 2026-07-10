"use client";

import { motion } from "framer-motion";
import { Apple, PlaySquare, CalendarCheck, TrendingUp, Bell } from "lucide-react";
import { FloatingShapes } from "@/components/floating-shapes";

const features = [
  { icon: CalendarCheck, text: "Book classes in seconds" },
  { icon: TrendingUp, text: "Track your progress" },
  { icon: Bell, text: "Get workout reminders" },
];

export default function MobileAppPromo() {
  return (
    <section className="relative overflow-hidden bg-ink py-24">
      <FloatingShapes variant="cta" />
      <div className="container relative grid items-center gap-14 lg:grid-cols-2">
        <div>
          <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-white">
            Members App
          </span>
          <h2 className="font-heading text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Your Gym, In Your Pocket
          </h2>
          <p className="mt-5 max-w-md text-slate-400">
            Book classes, track workouts, and stay connected with your coach — all from the
            official app, included free with every membership.
          </p>

          <div className="mt-8 space-y-4">
            {features.map((f, i) => (
              <motion.div
                key={f.text}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="flex items-center gap-3"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white">
                  <f.icon size={18} />
                </span>
                <span className="text-white">{f.text}</span>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <button className="flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-ink transition-transform hover:scale-105">
              <Apple size={18} /> App Store
            </button>
            <button className="flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-ink transition-transform hover:scale-105">
              <PlaySquare size={18} /> Google Play
            </button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto w-full max-w-xs"
        >
          <div className="rounded-[2.5rem] border-8 border-white/10 bg-gradient-to-br from-royal to-emerald p-1.5 shadow-premium">
            <div className="flex aspect-[9/19] flex-col justify-between rounded-[2rem] bg-white p-5">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-heading text-sm font-bold text-ink">Today</span>
                  <span className="h-8 w-8 rounded-full bg-brand-gradient" />
                </div>
                <div className="mt-6 rounded-2xl bg-section p-4">
                  <p className="text-xs font-semibold uppercase tracking-widest text-royal">Next Class</p>
                  <p className="mt-1 font-heading text-lg font-bold text-ink">HIIT Blast</p>
                  <p className="text-xs text-muted">6:00 PM · Jordan Blake</p>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2">
                  {["Mon", "Tue", "Wed"].map((d, i) => (
                    <div key={d} className={`rounded-xl p-2 text-center ${i === 1 ? "bg-brand-gradient text-white" : "bg-section text-muted"}`}>
                      <p className="text-[10px] font-semibold uppercase">{d}</p>
                      <p className="text-sm font-bold">{12 + i}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-2xl bg-emerald/10 p-3 text-center text-xs font-semibold text-emerald-dark">
                4 workouts logged this week 🔥
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
