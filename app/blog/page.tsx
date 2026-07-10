import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { blogPosts } from "@/lib/data";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Blog",
  description: `Training tips, nutrition guidance, and wellness advice from the ${siteConfig.name} coaching team.`,
};

export default function BlogPage() {
  return (
    <>
      <PageHeader eyebrow="Blog" title="Training Tips & Insights" description="Advice from our coaching team, straight from the gym floor." />

      <section className="bg-white py-24">
        <div className="container grid gap-8 md:grid-cols-3">
          {blogPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group overflow-hidden rounded-2xl border border-border bg-section shadow-soft transition-shadow hover:shadow-card-hover"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-widest text-royal shadow-soft">
                  {post.category}
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-heading text-xl font-bold text-ink">{post.title}</h3>
                <p className="mt-2 text-sm text-muted">{post.excerpt}</p>
                <div className="mt-4 flex items-center gap-4 border-t border-border pt-4 text-xs text-muted">
                  <span className="flex items-center gap-1">
                    <Calendar size={13} />
                    {new Date(post.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={13} /> {post.readTime}
                  </span>
                </div>
                <span className="mt-4 flex items-center gap-1 text-sm font-semibold text-royal opacity-0 transition-opacity group-hover:opacity-100">
                  Read more <ArrowRight size={14} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
