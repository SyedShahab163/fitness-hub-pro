import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import GallerySection from "@/components/gallery-section";
import InstagramFeed from "@/components/instagram-feed";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Gallery",
  description: `Take a look inside ${siteConfig.name}.`,
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader eyebrow="Gallery" title="Inside The Gym" />
      <GallerySection />
      <InstagramFeed />
    </>
  );
}
