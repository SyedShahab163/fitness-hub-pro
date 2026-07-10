import Link from "next/link";
import { Dumbbell, Instagram, Facebook, Twitter, Phone, MapPin, Mail } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { Newsletter } from "@/components/newsletter";

export default function Footer() {
  return (
    <footer className="bg-ink">
      <div className="container grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="flex items-center gap-2 font-heading text-xl font-bold tracking-tight text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-gradient">
              <Dumbbell size={18} className="text-white" />
            </span>
            {siteConfig.shortName}
          </Link>
          <p className="mt-4 text-sm text-slate-400">{siteConfig.description}</p>
          <div className="mt-4 flex gap-3">
            <a href={siteConfig.socials.instagram} aria-label="Instagram" className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-royal-light hover:text-royal-light">
              <Instagram size={16} />
            </a>
            <a href={siteConfig.socials.facebook} aria-label="Facebook" className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-royal-light hover:text-royal-light">
              <Facebook size={16} />
            </a>
            <a href={siteConfig.socials.twitter} aria-label="Twitter" className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-royal-light hover:text-royal-light">
              <Twitter size={16} />
            </a>
          </div>
        </div>

        <div>
          <h3 className="mb-4 font-heading text-lg font-bold text-white">Quick Links</h3>
          <ul className="space-y-2">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm text-slate-400 transition-colors hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-heading text-lg font-bold text-white">Contact &amp; Hours</h3>
          <ul className="space-y-3 text-sm text-slate-400">
            <li className="flex items-start gap-2">
              <Phone size={16} className="mt-0.5 shrink-0 text-emerald" /> {siteConfig.phone}
            </li>
            <li className="flex items-start gap-2">
              <Mail size={16} className="mt-0.5 shrink-0 text-emerald" /> {siteConfig.email}
            </li>
            <li className="flex items-start gap-2">
              <MapPin size={16} className="mt-0.5 shrink-0 text-emerald" /> {siteConfig.address.line}
            </li>
            {siteConfig.hours.map((h) => (
              <li key={h.day} className="flex justify-between gap-4">
                <span>{h.day}</span>
                <span className="text-white">{h.time}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-heading text-lg font-bold text-white">Stay Updated</h3>
          <p className="mb-4 text-sm text-slate-400">Training tips and offers, straight to your inbox.</p>
          <Newsletter dark />
        </div>
      </div>

      <div className="border-t border-white/10 py-6">
        <p className="text-center text-xs text-slate-500">
          © {new Date().getFullYear()} {siteConfig.name}. All rights reserved. · Demo template — customize freely.
        </p>
      </div>
    </footer>
  );
}
