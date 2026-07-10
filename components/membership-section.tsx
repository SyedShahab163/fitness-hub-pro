import { SectionTitle } from "@/components/ui/section-title";
import { PricingCard } from "@/components/pricing-card";
import { membershipPlans } from "@/lib/data";

export default function MembershipSection() {
  return (
    <section className="bg-section py-24">
      <div className="container">
        <SectionTitle eyebrow="Membership" title="Simple, Honest Pricing" description="No hidden fees. Cancel or upgrade anytime." />
        <div className="grid gap-8 lg:grid-cols-3">
          {membershipPlans.map((plan, i) => (
            <PricingCard key={plan.id} plan={plan} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
