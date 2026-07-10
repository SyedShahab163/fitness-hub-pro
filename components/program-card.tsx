"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Flame,
  Dumbbell,
  Weight,
  Activity,
  HeartPulse,
  Timer,
  UserCheck,
  Sparkles,
  ArrowUpRight,
  Clock,
  type LucideIcon,
} from "lucide-react";
import type { Program } from "@/types";

const iconMap: Record<string, LucideIcon> = {
  Flame,
  Dumbbell,
  Weight,
  Activity,
  HeartPulse,
  Timer,
  UserCheck,
  Sparkles,
};

export function ProgramCard({ program, index = 0 }: { program: Program; index?: number }) {
  const Icon = iconMap[program.icon] ?? Dumbbell;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.1 }}
      whileHover={{ y: -8 }}
      className="group overflow-hidden rounded-2xl border border-border bg-white shadow-soft transition-shadow hover:shadow-card-hover"
    >
      <div className="relative h-44 overflow-hidden">
        <Image
          src={program.image}
          alt={program.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, 25vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent" />
        <span className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-soft">
          <Icon size={18} className="text-royal" />
        </span>
      </div>
      <div className="p-6">
        <h3 className="font-heading text-xl font-bold text-ink">{program.title}</h3>
        <p className="mt-2 text-sm text-muted">{program.description}</p>
        <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
          <span className="flex items-center gap-1 text-xs font-medium text-muted">
            <Clock size={13} /> {program.duration}
          </span>
          <span className="flex items-center gap-1 text-sm font-semibold text-royal opacity-0 transition-opacity group-hover:opacity-100">
            Learn more <ArrowUpRight size={14} />
          </span>
        </div>
      </div>
    </motion.div>
  );
}
