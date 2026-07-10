export function FloatingShapes({ variant = "hero" }: { variant?: "hero" | "cta" }) {
  if (variant === "cta") {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -left-10 top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl animate-float" />
        <div className="absolute -right-6 bottom-0 h-56 w-56 rounded-full bg-white/10 blur-3xl animate-float-slow" />
      </div>
    );
  }

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute left-[8%] top-24 h-16 w-16 rounded-2xl bg-emerald/15 blur-sm animate-float" />
      <div className="absolute right-[12%] top-40 h-24 w-24 rounded-full bg-royal/10 blur-md animate-float-slow" />
      <div className="absolute bottom-24 left-[20%] h-10 w-10 rotate-12 rounded-lg bg-accent/15 animate-float [animation-delay:1.5s]" />
      <div className="absolute bottom-10 right-[20%] h-20 w-20 rounded-full bg-emerald/10 blur-lg animate-float-slow [animation-delay:2s]" />
    </div>
  );
}
