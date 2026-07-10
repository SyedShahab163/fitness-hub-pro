"use client";

import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { Newsletter } from "@/components/newsletter";

export default function NewsletterSection() {
  return (
    <section className="bg-section py-20">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto flex max-w-2xl flex-col items-center gap-5 rounded-[2rem] border border-border bg-white p-10 text-center shadow-premium"
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-gradient">
            <Mail size={24} className="text-white" />
          </span>
          <h2 className="font-heading text-3xl font-bold text-ink">Get Training Tips In Your Inbox</h2>
          <p className="text-muted">Weekly workouts, nutrition advice, and member offers. No spam, unsubscribe anytime.</p>
          <div className="w-full max-w-sm">
            <Newsletter />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
