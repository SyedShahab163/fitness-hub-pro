"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function SectionTitle({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={cn("mb-12 md:mb-16", align === "center" ? "mx-auto max-w-2xl text-center" : "text-left", className)}
    >
      <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-royal/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-royal">
        {eyebrow}
      </span>
      <h2 className="font-heading text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">
        {title}
      </h2>
      {description && <p className="mt-4 text-base text-muted md:text-lg">{description}</p>}
    </motion.div>
  );
}
