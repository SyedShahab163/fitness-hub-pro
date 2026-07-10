/**
 * SITE CONFIG — this is a reusable demo template.
 * To rebrand for a new gym client, this file (plus lib/data.ts) is the
 * only place that needs to change. Nothing else references business
 * details directly.
 */
export const siteConfig = {
  name: "FitPeak Gym",
  shortName: "FitPeak",
  tagline: "Elevate Your Limits.",
  description:
    "FitPeak Gym is a premium fitness club built around real coaching, modern equipment, and a community that pushes you further. Join a program designed around your goals.",
  url: "https://fitpeak-demo.com",
  phone: "+1 (555) 010-2938",
  email: "hello@fitpeak-demo.com",
  address: {
    line: "128 Elevation Ave, Suite 4, Springfield",
    locality: "Springfield",
    region: "State",
    country: "US",
  },
  socials: {
    instagram: "#",
    facebook: "#",
    twitter: "#",
    youtube: "#",
  },
  rating: { value: 4.9, count: 240 },
  hours: [
    { day: "Monday – Friday", time: "6:00 AM – 10:00 PM" },
    { day: "Saturday – Sunday", time: "8:00 AM – 8:00 PM" },
  ],
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Programs", href: "/programs" },
    { label: "Trainers", href: "/trainers" },
    { label: "Membership", href: "/membership" },
    { label: "Gallery", href: "/gallery" },
    { label: "Testimonials", href: "/testimonials" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],
};

export type SiteConfig = typeof siteConfig;
