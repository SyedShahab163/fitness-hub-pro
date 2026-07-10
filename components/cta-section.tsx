"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FloatingShapes } from "@/components/floating-shapes";

export default function CtaSection() {
  return (
    <section className="relative overflow-hidden bg-brand-gradient py-20 md:py-28">
      <FloatingShapes variant="cta" />
      <div className="container relative text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl font-heading text-4xl font-bold leading-tight text-white sm:text-5xl"
        >
          Your first session is on us.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mx-auto mt-4 max-w-xl text-lg text-white/85"
        >
          No contracts, no pressure — just come see what training here actually feels like.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-8"
        >
          <Button
            size="lg"
            className="bg-white text-royal shadow-none hover:bg-white hover:shadow-[0_0_40px_rgba(255,255,255,0.4)]"
            onClick={() => (window.location.href = "/contact")}
          >
            Claim Your Free Trial <ArrowRight size={18} />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
