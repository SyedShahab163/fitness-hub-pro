"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Apple, ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { nutritionPlans } from "@/lib/data";

export default function NutritionCoaching() {
  return (
    <section className="bg-white py-24">
      <div className="container grid gap-14 lg:grid-cols-2 lg:items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-premium"
        >
          <Image
            src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=1000&auto=format&fit=crop"
            alt="Healthy meal prep for nutrition coaching"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </motion.div>

        <div>
          <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-emerald/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-emerald-dark">
            <Apple size={14} /> Nutrition Coaching
          </span>
          <h2 className="font-heading text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            Training Gets You There Faster With The Right Fuel
          </h2>
          <p className="mt-5 text-muted">
            Workouts alone only go so far. Our nutrition coaches build simple, sustainable plans
            around your lifestyle — no extreme diets, no guesswork.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {nutritionPlans.map((plan, i) => (
              <motion.div
                key={plan.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="rounded-xl border border-border bg-section p-4"
              >
                <Check size={16} className="text-emerald" />
                <p className="mt-2 font-heading text-sm font-bold text-ink">{plan.title}</p>
                <p className="mt-1 text-xs text-muted">{plan.desc}</p>
              </motion.div>
            ))}
          </div>

          <Button size="lg" className="mt-8" onClick={() => (window.location.href = "/contact")}>
            Talk to a Nutrition Coach <ArrowRight size={16} />
          </Button>
        </div>
      </div>
    </section>
  );
}
