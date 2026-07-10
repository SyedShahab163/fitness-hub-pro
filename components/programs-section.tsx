import { SectionTitle } from "@/components/ui/section-title";
import { ProgramCard } from "@/components/program-card";
import { programs } from "@/lib/data";
import type { Program } from "@/types";

export default function ProgramsSection({
  limit,
  eyebrow = "Training",
  title = "Featured Programs",
}: {
  limit?: number;
  eyebrow?: string;
  title?: string;
}) {
  const list: Program[] = limit ? programs.slice(0, limit) : programs;

  return (
    <section className="bg-section py-24">
      <div className="container">
        <SectionTitle
          eyebrow={eyebrow}
          title={title}
          description="Whichever goal you're chasing, there's a program designed to get you there."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((p, i) => (
            <ProgramCard key={p.id} program={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
