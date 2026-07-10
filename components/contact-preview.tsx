"use client";

import { motion } from "framer-motion";
import { Phone, MapPin, Mail, ArrowRight } from "lucide-react";
import { SectionTitle } from "@/components/ui/section-title";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

export default function ContactPreview() {
  const items = [
    { icon: Phone, label: "Call Us", value: siteConfig.phone, href: `tel:${siteConfig.phone}` },
    { icon: Mail, label: "Email Us", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
    { icon: MapPin, label: "Visit Us", value: siteConfig.address.line, href: "/contact" },
  ];

  return (
    <section className="bg-section py-24">
      <div className="container">
        <SectionTitle eyebrow="Get In Touch" title="Ready When You Are" description="Reach out any time, or head straight to the contact page to send a message." />

        <div className="grid gap-6 md:grid-cols-3">
          {items.map((item, i) => (
            <motion.a
              key={item.label}
              href={item.href}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex items-start gap-4 rounded-2xl border border-border bg-white p-6 shadow-soft transition-shadow hover:shadow-card-hover"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-gradient">
                <item.icon size={20} className="text-white" />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-muted">{item.label}</p>
                <p className="mt-1 font-heading text-base font-bold text-ink">{item.value}</p>
              </div>
            </motion.a>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button size="lg" onClick={() => (window.location.href = "/contact")}>
            Go to Contact Page <ArrowRight size={18} />
          </Button>
        </div>
      </div>
    </section>
  );
}
