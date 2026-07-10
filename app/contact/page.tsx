import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import ContactForm from "@/components/contact-form";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${siteConfig.name} — send a message or start your free trial today.`,
};

export default function ContactPage() {
  return (
    <>
      <PageHeader eyebrow="Get In Touch" title="Start Your Free Trial" description="Fill out the form and our team will call you within a few hours." />
      <section className="bg-section py-24">
        <div className="container">
          <ContactForm />
        </div>
      </section>
    </>
  );
}
