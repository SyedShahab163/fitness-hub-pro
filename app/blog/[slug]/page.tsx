import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import { blogPosts } from "@/lib/data";
import CtaSection from "@/components/cta-section";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};
  return { title: post.title, description: post.excerpt };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <>
      <article className="bg-white pb-20 pt-32 md:pt-40">
        <div className="container max-w-3xl">
          <Link href="/blog" className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-royal">
            <ArrowLeft size={16} /> Back to Blog
          </Link>

          <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-royal/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-royal">
            {post.category}
          </span>
          <h1 className="font-heading text-4xl font-bold tracking-tight text-ink sm:text-5xl">{post.title}</h1>

          <div className="mt-4 flex flex-wrap items-center gap-5 text-sm text-muted">
            <span className="flex items-center gap-1">
              <User size={14} /> {post.author}
            </span>
            <span className="flex items-center gap-1">
              <Calendar size={14} />
              {new Date(post.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
            </span>
            <span className="flex items-center gap-1">
              <Clock size={14} /> {post.readTime}
            </span>
          </div>

          <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-2xl shadow-card">
            <Image src={post.image} alt={post.title} fill className="object-cover" sizes="768px" priority />
          </div>

          <div className="prose prose-slate mt-10 max-w-none">
            {post.content.map((paragraph, i) => (
              <p key={i} className="mb-5 leading-relaxed text-muted">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </article>
      <CtaSection />
    </>
  );
}
