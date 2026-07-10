"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { SectionTitle } from "@/components/ui/section-title";
import { galleryImages } from "@/lib/data";

export default function GallerySection({ limit }: { limit?: number }) {
  const [active, setActive] = useState<number | null>(null);
  const images = limit ? galleryImages.slice(0, limit) : galleryImages;

  return (
    <section className="bg-section py-24">
      <div className="container">
        <SectionTitle eyebrow="Gallery" title="Inside The Gym" />

        <div className="columns-2 gap-4 sm:columns-3 lg:columns-4 [&>*]:mb-4">
          {images.map((src, i) => (
            <motion.button
              key={src}
              type="button"
              onClick={() => setActive(i)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: (i % 4) * 0.08 }}
              className="group relative block w-full overflow-hidden rounded-xl shadow-soft"
              aria-label="Open gallery image"
            >
              <Image
                src={src}
                alt={`Gym facility photo ${i + 1}`}
                width={500}
                height={i % 3 === 0 ? 650 : 400}
                className="w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/90 p-6"
            onClick={() => setActive(null)}
          >
            <button aria-label="Close lightbox" onClick={() => setActive(null)} className="absolute right-6 top-6 text-white">
              <X size={28} />
            </button>
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} className="relative max-h-[85vh] w-full max-w-3xl">
              <Image src={images[active]} alt="Gym facility, enlarged view" width={1200} height={900} className="h-auto w-full rounded-xl object-contain" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
