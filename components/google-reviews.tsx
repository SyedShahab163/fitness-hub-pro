"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { SectionTitle } from "@/components/ui/section-title";
import { googleReviews } from "@/lib/data";
import { siteConfig } from "@/lib/site-config";

function GoogleG() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.99.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
  );
}

export default function GoogleReviews() {
  return (
    <section className="bg-white py-24">
      <div className="container">
        <SectionTitle eyebrow="Google Reviews" title="What Google Says About Us" />

        <div className="mb-10 flex justify-center">
          <div className="flex items-center gap-3 rounded-2xl border border-border bg-section px-6 py-4 shadow-soft">
            <GoogleG />
            <div>
              <div className="flex items-center gap-1">
                <span className="font-heading text-xl font-bold text-ink">{siteConfig.rating.value}</span>
                <span className="flex" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={14} className="fill-accent text-accent" />
                  ))}
                </span>
              </div>
              <p className="text-xs text-muted">Based on {siteConfig.rating.count}+ Google reviews</p>
            </div>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {googleReviews.map((r, i) => (
            <motion.div
              key={r.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="rounded-2xl border border-border bg-section p-5 shadow-soft"
            >
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-gradient text-xs font-bold text-white">
                  {r.name.charAt(0)}
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink">{r.name}</p>
                  <p className="text-[11px] text-muted">{r.date}</p>
                </div>
              </div>
              <div className="mt-3 flex" aria-hidden="true">
                {Array.from({ length: r.rating }).map((_, j) => (
                  <Star key={j} size={12} className="fill-accent text-accent" />
                ))}
              </div>
              <p className="mt-2 text-sm text-muted">{r.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
