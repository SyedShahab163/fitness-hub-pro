import { SectionTitle } from "@/components/ui/section-title";
import { TrainerCard } from "@/components/trainer-card";
import { trainers } from "@/lib/data";

export default function TrainersSection({
  eyebrow = "Our Team",
  title = "Meet Our Trainers",
}: {
  eyebrow?: string;
  title?: string;
}) {
  return (
    <section className="bg-white py-24">
      <div className="container">
        <SectionTitle
          eyebrow={eyebrow}
          title={title}
          description="Certified, experienced, and genuinely invested in your progress."
        />
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {trainers.map((t, i) => (
            <TrainerCard key={t.id} trainer={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
