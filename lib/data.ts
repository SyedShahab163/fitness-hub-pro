import type {
  Program,
  Trainer,
  MembershipPlan,
  Testimonial,
  StatItem,
  FaqItem,
  BlogPost,
  Transformation,
} from "@/types";

export const whyChooseUs = [
  { title: "Certified Coaches", desc: "Every trainer is certified and hands-on with your progress.", icon: "BadgeCheck" },
  { title: "Modern Equipment", desc: "Premium, regularly maintained strength & cardio machines.", icon: "Dumbbell" },
  { title: "Flexible Membership", desc: "Plans that adapt to your schedule, not the other way around.", icon: "CalendarCheck" },
  { title: "Personal Training", desc: "One-on-one coaching built entirely around your goals.", icon: "UserCheck" },
  { title: "Nutrition Guidance", desc: "Simple, sustainable nutrition coaching alongside training.", icon: "Apple" },
  { title: "Clean Environment", desc: "A space that's cleaned and cared for like it's ours to keep.", icon: "Sparkles" },
];

export const programs: Program[] = [
  {
    id: "weight-loss",
    title: "Weight Loss",
    description: "Structured fat-loss programming pairing strength work with metabolic conditioning.",
    icon: "Flame",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=800&auto=format&fit=crop",
    duration: "45–60 min",
    level: "All Levels",
  },
  {
    id: "muscle-building",
    title: "Muscle Building",
    description: "Progressive hypertrophy blocks built around compound lifts and controlled volume.",
    icon: "Dumbbell",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=800&auto=format&fit=crop",
    duration: "60 min",
    level: "Intermediate",
  },
  {
    id: "strength-training",
    title: "Strength Training",
    description: "Powerlifting-inspired programming for building raw, measurable strength.",
    icon: "Weight",
    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=800&auto=format&fit=crop",
    duration: "60–75 min",
    level: "Intermediate",
  },
  {
    id: "functional-training",
    title: "Functional Training",
    description: "Movement patterns that carry directly over to daily life and sport.",
    icon: "Activity",
    image: "https://images.unsplash.com/photo-1517964603305-4e5e5f5e1e9a?q=80&w=800&auto=format&fit=crop",
    duration: "45 min",
    level: "All Levels",
  },
  {
    id: "cardio",
    title: "Cardio Conditioning",
    description: "Heart-rate zoned sessions built for endurance, recovery, and stamina.",
    icon: "HeartPulse",
    image: "https://images.unsplash.com/photo-1538805060514-97d9cc17730c?q=80&w=800&auto=format&fit=crop",
    duration: "30–45 min",
    level: "All Levels",
  },
  {
    id: "hiit",
    title: "HIIT & CrossTraining",
    description: "High-intensity functional workouts that change daily — never boring.",
    icon: "Timer",
    image: "https://images.unsplash.com/photo-1549060279-7e168fcee0c2?q=80&w=800&auto=format&fit=crop",
    duration: "30 min",
    level: "Advanced",
  },
  {
    id: "personal-training",
    title: "Personal Training",
    description: "One-on-one coaching, fully customized around your goals and schedule.",
    icon: "UserCheck",
    image: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=800&auto=format&fit=crop",
    duration: "Custom",
    level: "All Levels",
  },
  {
    id: "womens-fitness",
    title: "Women's Fitness",
    description: "A dedicated, supportive space and programming designed for women.",
    icon: "Sparkles",
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=800&auto=format&fit=crop",
    duration: "45 min",
    level: "All Levels",
  },
];

export const trainers: Trainer[] = [
  {
    id: "trainer-1",
    name: "Marcus Reed",
    role: "Head Coach",
    experience: "9+ Years",
    specialty: "Strength & Powerlifting",
    bio: "Marcus has coached everyone from first-timers to competitive powerlifters, with a focus on clean technique and steady progress.",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=800&auto=format&fit=crop",
    social: { instagram: "#" },
  },
  {
    id: "trainer-2",
    name: "Elena Cruz",
    role: "Women's Fitness Coach",
    experience: "6+ Years",
    specialty: "Functional & Fat Loss",
    bio: "Elena builds programs that fit real, busy lives — sustainable habits over crash routines.",
    image: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?q=80&w=800&auto=format&fit=crop",
    social: { instagram: "#" },
  },
  {
    id: "trainer-3",
    name: "Jordan Blake",
    role: "Strength Coach",
    experience: "5+ Years",
    specialty: "Hypertrophy & Conditioning",
    bio: "Jordan specializes in helping members build visible, lasting muscle without burning out.",
    image: "https://images.unsplash.com/photo-1567013127542-490d757e6349?q=80&w=800&auto=format&fit=crop",
    social: { instagram: "#" },
  },
  {
    id: "trainer-4",
    name: "Priya Nair",
    role: "Nutrition & Wellness Coach",
    experience: "4+ Years",
    specialty: "Nutrition Coaching",
    bio: "Priya pairs training plans with realistic nutrition guidance members can actually stick to.",
    image: "https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=800&auto=format&fit=crop",
    social: { instagram: "#" },
  },
];

export const membershipPlans: MembershipPlan[] = [
  {
    id: "basic",
    name: "Basic",
    price: 39,
    period: "/mo",
    description: "Everything you need to get started.",
    features: ["Full gym floor access", "Locker access", "1 free fitness assessment", "Standard hours access"],
  },
  {
    id: "standard",
    name: "Standard",
    price: 69,
    period: "/mo",
    description: "Our most popular plan for consistent progress.",
    features: [
      "Everything in Basic",
      "Group classes included",
      "Nutrition guidance",
      "Extended hours access",
      "Monthly progress tracking",
    ],
    recommended: true,
  },
  {
    id: "premium",
    name: "Premium",
    price: 119,
    period: "/mo",
    description: "Full access, personal coaching, zero limits.",
    features: [
      "Everything in Standard",
      "4 personal training sessions/mo",
      "Custom meal planning",
      "24/7 access",
      "Priority class booking",
    ],
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Ryan Coleman",
    role: "Member since 2023",
    quote: "The coaching here actually pays attention. I dropped weight steadily without feeling like I was starving myself.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop",
  },
  {
    id: "t2",
    name: "Sofia Martins",
    role: "Member since 2022",
    quote: "Clean equipment, real trainers, no attitude. The women's fitness sessions changed how I train completely.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop",
  },
  {
    id: "t3",
    name: "David Okafor",
    role: "Member since 2024",
    quote: "Best strength coaching I've found. My numbers went up faster here than anywhere else I've trained.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=200&auto=format&fit=crop",
  },
  {
    id: "t4",
    name: "Hannah Lee",
    role: "Member since 2023",
    quote: "It doesn't feel like a chore anymore. The energy in this gym genuinely keeps me coming back.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=200&auto=format&fit=crop",
  },
];

export const stats: StatItem[] = [
  { id: "s1", value: 240, suffix: "+", label: "Happy Members" },
  { id: "s2", value: 4.9, suffix: "★", label: "Average Rating" },
  { id: "s3", value: 12000, suffix: "+", label: "Workouts Completed" },
  { id: "s4", value: 8, suffix: "+", label: "Years Experience" },
];

export const faqs: FaqItem[] = [
  { id: "f1", question: "Do I need a membership to try a class?", answer: "No — we offer a free trial session so you can experience a class before committing to any plan." },
  { id: "f2", question: "Can I freeze or cancel my membership?", answer: "Yes, all plans can be paused or cancelled with 7 days' notice, no hidden penalties." },
  { id: "f3", question: "Are personal trainers included in every plan?", answer: "Personal training sessions are included in the Premium plan, and available as add-ons on Basic and Standard." },
  { id: "f4", question: "What are your opening hours?", answer: "We're open Monday–Friday 6am–10pm and weekends 8am–8pm." },
  { id: "f5", question: "Is there a joining fee?", answer: "No joining fees, no long-term contracts — just a simple monthly plan you can adjust anytime." },
];

export const galleryImages = [
  "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1591740276420-2d367caf7db2?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1584735175315-9d5df23860e6?q=80&w=1000&auto=format&fit=crop",
];

export const transformations: Transformation[] = [
  {
    id: "tr1",
    name: "Alex P.",
    result: "Lost 18kg in 6 months",
    duration: "6 months",
    beforeImage: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=500&auto=format&fit=crop",
    afterImage: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=500&auto=format&fit=crop",
  },
  {
    id: "tr2",
    name: "Nina R.",
    result: "Gained 6kg lean muscle",
    duration: "8 months",
    beforeImage: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=500&auto=format&fit=crop",
    afterImage: "https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=500&auto=format&fit=crop",
  },
  {
    id: "tr3",
    name: "Tom H.",
    result: "Doubled his deadlift",
    duration: "12 months",
    beforeImage: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=500&auto=format&fit=crop",
    afterImage: "https://images.unsplash.com/photo-1567013127542-490d757e6349?q=80&w=500&auto=format&fit=crop",
  },
];

export const classSchedule = [
  { day: "Monday", classes: [
    { time: "6:00 AM", name: "Strength Foundations", trainer: "Marcus Reed" },
    { time: "9:00 AM", name: "HIIT Blast", trainer: "Jordan Blake" },
    { time: "6:00 PM", name: "Women's Fitness", trainer: "Elena Cruz" },
  ]},
  { day: "Tuesday", classes: [
    { time: "7:00 AM", name: "Cardio Conditioning", trainer: "Priya Nair" },
    { time: "12:00 PM", name: "Functional Training", trainer: "Marcus Reed" },
    { time: "7:00 PM", name: "CrossTraining", trainer: "Jordan Blake" },
  ]},
  { day: "Wednesday", classes: [
    { time: "6:00 AM", name: "Strength Foundations", trainer: "Marcus Reed" },
    { time: "9:00 AM", name: "Women's Fitness", trainer: "Elena Cruz" },
    { time: "6:00 PM", name: "HIIT Blast", trainer: "Jordan Blake" },
  ]},
  { day: "Thursday", classes: [
    { time: "7:00 AM", name: "Cardio Conditioning", trainer: "Priya Nair" },
    { time: "12:00 PM", name: "Muscle Building", trainer: "Jordan Blake" },
    { time: "6:00 PM", name: "Functional Training", trainer: "Marcus Reed" },
  ]},
  { day: "Friday", classes: [
    { time: "6:00 AM", name: "Strength Foundations", trainer: "Marcus Reed" },
    { time: "9:00 AM", name: "HIIT Blast", trainer: "Jordan Blake" },
    { time: "5:00 PM", name: "Women's Fitness", trainer: "Elena Cruz" },
  ]},
  { day: "Saturday", classes: [
    { time: "9:00 AM", name: "CrossTraining", trainer: "Jordan Blake" },
    { time: "11:00 AM", name: "Cardio Conditioning", trainer: "Priya Nair" },
  ]},
  { day: "Sunday", classes: [
    { time: "10:00 AM", name: "Recovery & Mobility", trainer: "Elena Cruz" },
  ]},
];

export const ptPackages = [
  { id: "pt-starter", name: "Starter", sessions: 4, price: 160, description: "Perfect for building a foundation with focused, one-on-one guidance.", features: ["4 x 1-hour sessions", "Movement assessment", "Custom starter program"] },
  { id: "pt-momentum", name: "Momentum", sessions: 8, price: 300, description: "For members ready to commit to consistent, structured progress.", features: ["8 x 1-hour sessions", "Movement assessment", "Custom progressive program", "Bi-weekly check-ins"], recommended: true },
  { id: "pt-elite", name: "Elite", sessions: 16, price: 560, description: "Maximum support for serious, accelerated transformation.", features: ["16 x 1-hour sessions", "Movement assessment", "Fully custom programming", "Weekly check-ins", "Nutrition coaching included"] },
];

export const membershipComparison = {
  features: [
    { label: "Gym floor access", basic: true, standard: true, premium: true },
    { label: "Locker access", basic: true, standard: true, premium: true },
    { label: "Group classes", basic: false, standard: true, premium: true },
    { label: "Nutrition guidance", basic: false, standard: true, premium: true },
    { label: "Extended hours access", basic: false, standard: true, premium: true },
    { label: "24/7 access", basic: false, standard: false, premium: true },
    { label: "Personal training sessions", basic: false, standard: false, premium: "4/mo" },
    { label: "Custom meal planning", basic: false, standard: false, premium: true },
    { label: "Priority class booking", basic: false, standard: false, premium: true },
  ],
};

export const awards = [
  { title: "Best Gym Karachi", year: "2025", org: "FitLife Awards" },
  { title: "Top Rated Trainer Team", year: "2024", org: "Wellness Weekly" },
  { title: "Certified Excellence", year: "2024", org: "National Fitness Board" },
  { title: "5-Star Facility", year: "2023", org: "UrbanActive Guide" },
];

export const partnerBrands = ["NutriFuel", "FlexGear", "PulseWear", "IronCore Supplements", "ActiveTrack"];

export const googleReviews = [
  { id: "g1", name: "Ahsan Tariq", rating: 5, date: "2 weeks ago", text: "Genuinely the best gym experience I've had. Coaches actually correct your form instead of just watching." },
  { id: "g2", name: "Zara Sheikh", rating: 5, date: "1 month ago", text: "Clean, well-equipped, and the trainers know what they're doing. Highly recommend the women's fitness classes." },
  { id: "g3", name: "Bilal Khan", rating: 5, date: "1 month ago", text: "Signed up for the free trial and joined the same week. No pushy sales tactics, just good training." },
  { id: "g4", name: "Mahnoor Iqbal", rating: 4, date: "2 months ago", text: "Great atmosphere and solid programming. Would love slightly longer weekend hours." },
];

export const nutritionPlans = [
  { title: "Foundations", desc: "A simple, sustainable eating framework built around your schedule and preferences." },
  { title: "Performance", desc: "Macro-based coaching designed to fuel serious training and recovery." },
  { title: "Transformation", desc: "Full nutrition overhaul paired with weekly accountability check-ins." },
];

export const blogPosts: BlogPost[] = [
  {
    slug: "5-tips-for-beginners",
    title: "5 Tips Every Gym Beginner Should Know",
    excerpt: "Starting your fitness journey? These five fundamentals will save you months of trial and error.",
    content: [
      "Walking into a gym for the first time can feel overwhelming — racks of unfamiliar equipment, people who seem to know exactly what they're doing, and a nagging fear of getting it wrong.",
      "Start with compound movements. Squats, deadlifts, presses, and rows recruit the most muscle for your effort and teach your body to move as a unit.",
      "Progress slowly. Adding small amounts of weight or reps each week beats sporadic, aggressive jumps that lead to burnout or injury.",
      "Prioritize form over ego. Lighter weight with clean technique builds a foundation that heavier, sloppy lifting never will.",
      "Recovery is part of training, not separate from it. Sleep and nutrition determine how much of your gym work actually turns into results.",
    ],
    category: "Beginner Tips",
    author: "Marcus Reed",
    date: "2026-05-14",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1000&auto=format&fit=crop",
  },
  {
    slug: "nutrition-for-muscle-growth",
    title: "Nutrition Basics for Muscle Growth",
    excerpt: "You can't out-train a poor diet. Here's what actually matters for building muscle.",
    content: [
      "Muscle growth is driven by a combination of progressive training stimulus and adequate nutrition — neither one works well without the other.",
      "Protein intake matters most. Aim for a consistent daily amount spread across meals rather than obsessing over exact timing.",
      "Total calories set the ceiling. A slight surplus supports growth; being in a large deficit will blunt it regardless of how hard you train.",
      "Consistency beats perfection. A simple, repeatable eating pattern you can sustain outperforms a complicated plan you abandon after two weeks.",
    ],
    category: "Nutrition",
    author: "Priya Nair",
    date: "2026-04-02",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=1000&auto=format&fit=crop",
  },
  {
    slug: "why-recovery-matters",
    title: "Why Recovery Matters As Much As Training",
    excerpt: "More isn't always better. Here's how to think about rest, sleep, and recovery.",
    content: [
      "It's tempting to think progress comes purely from time spent training, but your body adapts and grows during recovery, not during the workout itself.",
      "Sleep is the single highest-leverage recovery tool available — most adults need 7 to 9 hours for optimal muscle repair and hormone regulation.",
      "Deload weeks, where you intentionally reduce training intensity, prevent the kind of accumulated fatigue that leads to injury or plateaus.",
      "Listen to persistent soreness or performance drops — they're signals to adjust volume, not badges of honor to push through blindly.",
    ],
    category: "Wellness",
    author: "Elena Cruz",
    date: "2026-03-18",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1517964603305-4e5e5f5e1e9a?q=80&w=1000&auto=format&fit=crop",
  },
];
