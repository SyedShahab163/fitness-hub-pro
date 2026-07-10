"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import type { Testimonial } from "@/types";

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="rounded-2xl border border-border bg-white p-8 text-center shadow-soft md:p-12"
    >
      <Quote className="mx-auto mb-4 text-royal" size={32} />
      <p className="font-heading text-xl font-medium leading-relaxed text-ink md:text-2xl">
        &ldquo;{testimonial.quote}&rdquo;
      </p>
      <div className="mt-6 flex justify-center gap-0.5" aria-hidden="true">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star key={i} size={16} className="fill-accent text-accent" />
        ))}
      </div>
      <div className="mt-5 flex items-center justify-center gap-3">
        <div className="relative h-11 w-11 overflow-hidden rounded-full">
          <Image src={testimonial.image} alt={testimonial.name} fill className="object-cover" sizes="44px" />
        </div>
        <div className="text-left">
          <p className="font-semibold text-ink">{testimonial.name}</p>
          <p className="text-sm text-muted">{testimonial.role}</p>
        </div>
      </div>
    </motion.div>
  );
}
