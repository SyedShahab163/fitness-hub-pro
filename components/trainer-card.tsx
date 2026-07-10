"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Instagram } from "lucide-react";
import type { Trainer } from "@/types";

export function TrainerCard({ trainer, index = 0 }: { trainer: Trainer; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="group overflow-hidden rounded-2xl border border-border bg-white shadow-soft transition-shadow hover:shadow-card-hover"
    >
      <div className="relative aspect-[3/4] overflow-hidden">
        <Image
          src={trainer.image}
          alt={`${trainer.name}, ${trainer.role}`}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          sizes="(max-width: 768px) 50vw, 25vw"
        />
        <a
          href={trainer.social.instagram}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${trainer.name} on Instagram`}
          className="absolute right-4 top-4 flex h-9 w-9 translate-y-[-8px] items-center justify-center rounded-full bg-white text-royal opacity-0 shadow-soft transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
        >
          <Instagram size={16} />
        </a>
      </div>
      <div className="p-5">
        <p className="text-xs font-bold uppercase tracking-widest text-royal">{trainer.role}</p>
        <h3 className="mt-1 font-heading text-xl font-bold text-ink">{trainer.name}</h3>
        <p className="text-sm text-muted">
          {trainer.experience} · {trainer.specialty}
        </p>
      </div>
    </motion.div>
  );
}
