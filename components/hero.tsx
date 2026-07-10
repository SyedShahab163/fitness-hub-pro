"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight, PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RatingBadge } from "@/components/ui/rating-badge";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { FloatingShapes } from "@/components/floating-shapes";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-section pb-16 pt-32 md:pb-24 md:pt-40">
      <div className="absolute inset-0 gradient-mesh" />
      <FloatingShapes variant="hero" />

      <div className="container relative grid items-center gap-12 lg:grid-cols-2">
        <div>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <RatingBadge />
          </motion.div>

          <motion.h1
            initial="hidden"
            animate="visible"
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } } }}
            className="mt-6 font-heading text-5xl font-bold leading-[1.05] tracking-tight text-ink sm:text-6xl md:text-7xl"
          >
            <motion.span
              variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
              className="block"
            >
              Elevate Your
            </motion.span>
            <motion.span
              variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
              className="block text-gradient"
            >
              Limits.
            </motion.span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-6 max-w-md text-lg text-muted"
          >
            Real coaching, modern equipment, and a program built entirely around your goals.
            Start with a free trial — no pressure, no contracts.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.75 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <Button size="lg" onClick={() => (window.location.href = "/contact")}>
              Join Now <ArrowRight size={18} />
            </Button>
            <Button size="lg" variant="secondary" onClick={() => (window.location.href = "/contact")}>
              <PlayCircle size={18} /> Free Trial
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="mt-14 flex max-w-lg gap-10 border-t border-border pt-8"
          >
            {[
              { value: 240, suffix: "+", label: "Members" },
              { value: 8, suffix: "+", label: "Years" },
              { value: 12000, suffix: "+", label: "Workouts" },
            ].map((s) => (
              <div key={s.label}>
                <div className="font-heading text-3xl font-bold text-ink md:text-4xl">
                  <AnimatedCounter value={s.value} suffix={s.suffix} />
                </div>
                <div className="text-xs uppercase tracking-widest text-muted">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="relative"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-card">
            <Image
              src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200&auto=format&fit=crop"
              alt="Member training with a coach at the gym"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="absolute -left-6 bottom-8 hidden w-48 rounded-2xl glass p-5 shadow-premium sm:block"
          >
            <div className="font-heading text-3xl font-bold text-gradient">4.9★</div>
            <p className="mt-1 text-sm text-muted">from 240+ verified members</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.05 }}
            className="absolute -right-4 -top-4 hidden items-center gap-2 rounded-2xl bg-emerald px-5 py-3 shadow-premium sm:flex"
          >
            <span className="h-2 w-2 rounded-full bg-white animate-pulse" />
            <span className="text-sm font-semibold text-white">12 spots left this week</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
