"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Calculator, ArrowRight } from "lucide-react";
import { SectionTitle } from "@/components/ui/section-title";
import { Button } from "@/components/ui/button";

type Unit = "metric" | "imperial";

function getCategory(bmi: number) {
  if (bmi < 18.5) return { label: "Underweight", color: "text-royal" };
  if (bmi < 25) return { label: "Healthy Range", color: "text-emerald" };
  if (bmi < 30) return { label: "Overweight", color: "text-accent" };
  return { label: "Above Range", color: "text-accent-dark" };
}

export default function BmiCalculator() {
  const [unit, setUnit] = useState<Unit>("metric");
  const [height, setHeight] = useState(170);
  const [weight, setWeight] = useState(70);

  const bmi = useMemo(() => {
    if (unit === "metric") {
      const m = height / 100;
      return weight / (m * m);
    }
    // imperial: height in inches, weight in lbs
    return (weight / (height * height)) * 703;
  }, [height, weight, unit]);

  const category = getCategory(bmi);
  const clampedPercent = Math.min(100, Math.max(0, ((bmi - 15) / (35 - 15)) * 100));

  return (
    <section className="bg-white py-24">
      <div className="container">
        <SectionTitle
          eyebrow="Free Tool"
          title="Know Your Starting Point"
          description="A quick BMI check to help set realistic, informed fitness goals — not a diagnosis, just a starting reference."
        />

        <div className="mx-auto grid max-w-4xl gap-8 rounded-[2rem] border border-border bg-section p-8 shadow-premium md:grid-cols-2 md:p-12">
          <div>
            <div className="mb-6 inline-flex rounded-full border border-border bg-white p-1">
              {(["metric", "imperial"] as Unit[]).map((u) => (
                <button
                  key={u}
                  onClick={() => setUnit(u)}
                  className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
                    unit === u ? "bg-brand-gradient text-white" : "text-muted"
                  }`}
                >
                  {u === "metric" ? "Metric" : "Imperial"}
                </button>
              ))}
            </div>

            <label className="mb-2 block text-sm font-medium text-muted">
              Height ({unit === "metric" ? "cm" : "in"})
            </label>
            <input
              type="range"
              min={unit === "metric" ? 120 : 47}
              max={unit === "metric" ? 220 : 87}
              value={height}
              onChange={(e) => setHeight(Number(e.target.value))}
              className="w-full accent-royal"
            />
            <div className="mb-6 mt-1 text-right font-heading text-lg font-bold text-ink">{height}</div>

            <label className="mb-2 block text-sm font-medium text-muted">
              Weight ({unit === "metric" ? "kg" : "lb"})
            </label>
            <input
              type="range"
              min={unit === "metric" ? 35 : 77}
              max={unit === "metric" ? 180 : 400}
              value={weight}
              onChange={(e) => setWeight(Number(e.target.value))}
              className="w-full accent-royal"
            />
            <div className="mt-1 text-right font-heading text-lg font-bold text-ink">{weight}</div>
          </div>

          <div className="flex flex-col items-center justify-center rounded-2xl bg-white p-8 shadow-soft">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gradient">
              <Calculator size={22} className="text-white" />
            </span>
            <motion.div
              key={bmi.toFixed(1)}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="mt-4 font-heading text-5xl font-bold text-ink"
            >
              {bmi > 0 && isFinite(bmi) ? bmi.toFixed(1) : "—"}
            </motion.div>
            <p className={`mt-1 text-sm font-semibold ${category.color}`}>{category.label}</p>

            <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-section">
              <motion.div
                className="h-full bg-brand-gradient"
                animate={{ width: `${clampedPercent}%` }}
                transition={{ duration: 0.4 }}
              />
            </div>

            <Button size="md" className="mt-6 w-full" onClick={() => (window.location.href = "/contact")}>
              Get a Free Fitness Plan <ArrowRight size={16} />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
