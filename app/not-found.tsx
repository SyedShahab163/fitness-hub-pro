import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center bg-section px-6 pt-24 text-center">
      <span className="font-heading text-8xl font-bold text-gradient">404</span>
      <h1 className="mt-4 font-heading text-3xl font-bold text-ink">Page Not Found</h1>
      <p className="mt-2 max-w-md text-muted">
        The page you&apos;re looking for doesn&apos;t exist or may have moved.
      </p>
      <Link href="/" className="mt-8">
        <Button size="lg">Back to Home</Button>
      </Link>
    </section>
  );
}
