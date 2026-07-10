"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Phone, MapPin, Mail, Send, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";
import { contactSchema } from "@/lib/validations";
import type { ApiResponse } from "@/types";

type Status = "idle" | "loading" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFieldErrors({});

    const formData = new FormData(e.currentTarget);
    const values = {
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      phone: String(formData.get("phone") || ""),
      message: String(formData.get("message") || ""),
    };

    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      setFieldErrors(parsed.error.flatten().fieldErrors as Record<string, string[]>);
      return;
    }

    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data: ApiResponse = await res.json();

      if (!res.ok || !data.success) {
        setStatus("error");
        setFeedback(!data.success ? data.error : "Something went wrong.");
        if (!data.success && data.fieldErrors) setFieldErrors(data.fieldErrors);
        return;
      }

      setStatus("success");
      setFeedback(data.message);
      e.currentTarget.reset();
    } catch {
      setStatus("error");
      setFeedback("Network error. Please try again.");
    }
  }

  return (
    <div className="grid gap-10 lg:grid-cols-5">
      <motion.form
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        onSubmit={handleSubmit}
        noValidate
        className="lg:col-span-3 space-y-5 rounded-2xl border border-border bg-white p-6 shadow-soft md:p-8"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className="mb-2 block text-sm font-medium text-muted">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              className="w-full rounded-lg border border-border bg-section px-4 py-3 text-ink outline-none transition-colors focus:border-royal"
              aria-invalid={!!fieldErrors.name}
            />
            {fieldErrors.name && <p className="mt-1 text-xs text-accent">{fieldErrors.name[0]}</p>}
          </div>
          <div>
            <label htmlFor="phone" className="mb-2 block text-sm font-medium text-muted">
              Phone (optional)
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              className="w-full rounded-lg border border-border bg-section px-4 py-3 text-ink outline-none transition-colors focus:border-royal"
            />
          </div>
        </div>

        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-medium text-muted">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            className="w-full rounded-lg border border-border bg-section px-4 py-3 text-ink outline-none transition-colors focus:border-royal"
            aria-invalid={!!fieldErrors.email}
          />
          {fieldErrors.email && <p className="mt-1 text-xs text-accent">{fieldErrors.email[0]}</p>}
        </div>

        <div>
          <label htmlFor="message" className="mb-2 block text-sm font-medium text-muted">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            className="w-full resize-none rounded-lg border border-border bg-section px-4 py-3 text-ink outline-none transition-colors focus:border-royal"
            aria-invalid={!!fieldErrors.message}
          />
          {fieldErrors.message && <p className="mt-1 text-xs text-accent">{fieldErrors.message[0]}</p>}
        </div>

        <Button type="submit" size="lg" className="w-full" disabled={status === "loading"}>
          {status === "loading" ? (
            <>
              <Loader2 size={18} className="animate-spin" /> Sending...
            </>
          ) : (
            <>
              <Send size={18} /> Send Message
            </>
          )}
        </Button>

        {status === "success" && (
          <div role="status" className="flex items-center gap-2 rounded-lg bg-emerald/10 px-4 py-3 text-sm text-emerald-dark">
            <CheckCircle2 size={18} /> {feedback}
          </div>
        )}
        {status === "error" && (
          <div role="alert" className="flex items-center gap-2 rounded-lg bg-accent/10 px-4 py-3 text-sm text-accent-dark">
            <AlertCircle size={18} /> {feedback}
          </div>
        )}
      </motion.form>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="lg:col-span-2 flex flex-col gap-4"
      >
        <div className="overflow-hidden rounded-2xl border border-border shadow-soft">
          <iframe
            title="Gym location map"
            src={`https://www.google.com/maps?q=${encodeURIComponent(siteConfig.address.line)}&output=embed`}
            className="h-64 w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <a
          href={`tel:${siteConfig.phone}`}
          className="flex items-center gap-4 rounded-2xl border border-border bg-white p-5 shadow-soft transition-shadow hover:shadow-card-hover"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-gradient">
            <Phone size={18} className="text-white" />
          </span>
          <div>
            <p className="text-xs uppercase tracking-widest text-muted">Call Us</p>
            <p className="font-heading text-lg font-bold text-ink">{siteConfig.phone}</p>
          </div>
        </a>

        <a
          href={`mailto:${siteConfig.email}`}
          className="flex items-center gap-4 rounded-2xl border border-border bg-white p-5 shadow-soft transition-shadow hover:shadow-card-hover"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-gradient">
            <Mail size={18} className="text-white" />
          </span>
          <div>
            <p className="text-xs uppercase tracking-widest text-muted">Email Us</p>
            <p className="font-heading text-lg font-bold text-ink">{siteConfig.email}</p>
          </div>
        </a>

        <div className="flex items-start gap-4 rounded-2xl border border-border bg-white p-5 shadow-soft">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-gradient">
            <MapPin size={18} className="text-white" />
          </span>
          <div>
            <p className="text-xs uppercase tracking-widest text-muted">Visit Us</p>
            <p className="text-sm text-ink">{siteConfig.address.line}</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
