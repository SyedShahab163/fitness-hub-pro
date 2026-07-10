import Hero from "@/components/hero";
import TrustedBy from "@/components/trusted-by";
import WhyChooseUs from "@/components/why-choose-us";
import ProgramsSection from "@/components/programs-section";
import MembershipSection from "@/components/membership-section";
import MembershipComparison from "@/components/membership-comparison";
import PtPackages from "@/components/pt-packages";
import TrainersSection from "@/components/trainers-section";
import Transformations from "@/components/transformations";
import NutritionCoaching from "@/components/nutrition-coaching";
import BmiCalculator from "@/components/bmi-calculator";
import ClassSchedule from "@/components/class-schedule";
import GallerySection from "@/components/gallery-section";
import Stats from "@/components/stats";
import GoogleReviews from "@/components/google-reviews";
import TestimonialsSection from "@/components/testimonials-section";
import MobileAppPromo from "@/components/mobile-app-promo";
import AwardsCertifications from "@/components/awards-certifications";
import FaqSection from "@/components/faq-section";
import BlogPreview from "@/components/blog-preview";
import CtaSection from "@/components/cta-section";
import ContactPreview from "@/components/contact-preview";
import NewsletterSection from "@/components/newsletter-section";
import InstagramFeed from "@/components/instagram-feed";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustedBy />
      <WhyChooseUs />
      <ProgramsSection limit={4} />
      <MembershipSection />
      <MembershipComparison />
      <PtPackages />
      <TrainersSection />
      <Transformations />
      <NutritionCoaching />
      <BmiCalculator />
      <ClassSchedule />
      <GallerySection limit={8} />
      <Stats />
      <AwardsCertifications />
      <GoogleReviews />
      <TestimonialsSection />
      <MobileAppPromo />
      <FaqSection />
      <BlogPreview />
      <CtaSection />
      <ContactPreview />
      <NewsletterSection />
      <InstagramFeed />
    </>
  );
}
