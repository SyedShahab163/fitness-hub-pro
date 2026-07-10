"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { newsletterSchema } from "@/lib/validations";
import type { ApiResponse } from "@/types";

export function Newsletter({ dark = false }: { dark?: boolean }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const parsed = newsletterSchema.safeParse({ email });
    if (!parsed.success) {
      setStatus("error");
      setMessage(parsed.error.issues[0]?.message || "Enter a valid email.");
      return;
    }
    setStatus("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data: ApiResponse = await res.json();
      if (!res.ok || !data.success) {
        setStatus("error");
        setMessage(!data.success ? data.error : "Something went wrong.");
        return;
      }
      setStatus("success");
      setMessage(data.message);
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again.");
    }
  }

  return (
    <div>
      <form onSubmit={handleSubmit} className="flex gap-2" noValidate>
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@email.com"
          className={
            dark
              ? "w-full rounded-lg border border-white/15 bg-white/10 px-3 py-2.5 text-sm text-white placeholder:text-white/50 outline-none transition-colors focus:border-white/40"
              : "w-full rounded-lg border border-border bg-white px-3 py-2.5 text-sm text-ink outline-none transition-colors focus:border-royal"
          }
        />
        <button
          type="submit"
          disabled={status === "loading"}
          aria-label="Subscribe"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-gradient text-white transition-transform hover:scale-105 disabled:opacity-50"
        >
          <Send size={16} />
        </button>
      </form>
      {message && (
        <p className={`mt-2 text-xs ${status === "success" ? "text-emerald" : "text-accent"}`}>{message}</p>
      )}
    </div>
  );
}
