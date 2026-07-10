"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";
import { galleryImages } from "@/lib/data";

export default function InstagramFeed() {
  const posts = galleryImages.slice(0, 6);

  return (
    <section className="bg-white py-24">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 flex flex-col items-center gap-3 text-center"
        >
          <span className="mb-1 inline-flex items-center gap-2 rounded-full bg-royal/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-royal">
            Follow Along
          </span>
          <h2 className="font-heading text-4xl font-bold tracking-tight text-ink sm:text-5xl">@fitpeakgym</h2>
          <p className="max-w-md text-muted">Daily training clips, transformations, and gym-floor moments.</p>
        </motion.div>

        <div className="grid grid-cols-3 gap-3 md:grid-cols-6">
          {posts.map((src, i) => (
            <a
              key={src}
              href={siteConfig.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block aspect-square overflow-hidden rounded-xl shadow-soft"
            >
              <Image
                src={src}
                alt={`Instagram post ${i + 1}`}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="(max-width: 768px) 33vw, 16vw"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-ink/0 transition-colors group-hover:bg-ink/40">
                <Instagram className="text-white opacity-0 transition-opacity group-hover:opacity-100" size={20} />
              </div>
            </a>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Button variant="secondary" size="lg" onClick={() => window.open(siteConfig.socials.instagram, "_blank")}>
            <Instagram size={18} /> Follow on Instagram
          </Button>
        </div>
      </div>
    </section>
  );
}
