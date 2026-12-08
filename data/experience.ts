export type ExperienceEntry = {
  role: string;
  company: string;
  period: string;
  group: "incoming" | "engineering" | "leadership";
  bullets: string[];
  roles?: { title: string; period: string }[];
};

export const experiences: ExperienceEntry[] = [
  {
    role: "Software Developer Intern",
    company: "IBM",
    period: "Incoming Summer 2027",
    group: "incoming",
    bullets: [],
  },
  {
    role: "Software Engineering Co-op",
    company: "John Hancock",
    period: "Incoming January 2027",
    group: "incoming",
    bullets: [],
  },
  {
    role: "Platform Engineer",
    company: "Livelo",
    period: "Jan 2026 – present",
    group: "engineering",
    roles: [
      { title: "Platform Engineer", period: "Sep 2026 – present" },
      { title: "Software Engineering Intern", period: "Jan 2026 – Aug 2026" },
    ],
    bullets: [
      "Cut monthly software costs from $1,800 to roughly $150 by building a full-stack booking system (React, TypeScript, Supabase) that replaced Shopify, HubSpot, and Zapier.",
      "Reduced manual processing time per booking from 30–45 minutes to 10 minutes by automating a workflow across Asana, Shopify, and Zapier, covering 150–200+ orders a month.",
      "Built an admin platform (Supabase, Stripe, Postmark, Auth0) used by 50+ partner locations to manage pricing, inventory, bookings, and order flow, using Claude Code to build an easy-to-use front-end for Supabase.",
      "Built a real-time chat system (Ably) with persistence, notifications, read receipts, and file sharing in 2–3 weeks, launching to 50+ partner locations.",
      "Own ongoing maintenance and reliability of the booking, admin, and chat platforms built during the internship, supporting 50+ partner locations across production systems.",
    ],
  },
  {
    role: "Undergraduate Research Intern (Data Analytics)",
    company: "PsychoLinguistics Lab, Boston University",
    period: "Sep 2025 – May 2026",
    group: "engineering",
    bullets: [
      "Engineered 5 Moral Foundations Questionnaire subscores from 32 survey items using Python and pandas, filtering 320 raw survey responses down to 182 valid submissions.",
      "Compared scores across a 26-person bilingual subsample (14 English, 12 Hindi speakers), finding English speakers scored higher on all 5 foundations. Results were presented at the Eastern Psychological Conference.",
    ],
  },
  {
    role: "Undergraduate Researcher",
    company: "Human to Everything (H2X) Lab, Boston University",
    period: "Oct 2025 – Dec 2025",
    group: "engineering",
    bullets: [
      "Collected motion-capture sensor data across 5 dog studies and cleaned JSON files for 100+ motion clips to support an ML model of canine kinematics.",
    ],
  },
  {
    role: "IT Support Technician",
    company: "Boston University IT Help Center",
    period: "Aug 2024 – Dec 2026",
    group: "engineering",
    bullets: [
      "Resolved 15–25 hardware, software, and account tickets per shift by phone, walk-in, and email, logging each in ServiceNow, and helped faculty debug code.",
    ],
  },
  {
    role: "Co-Director",
    company: "BostonHacks",
    period: "Jan 2025 – present",
    group: "leadership",
    roles: [
      { title: "Co-Director", period: "Dec 2026 – present" },
      { title: "Logistics Team", period: "Jan 2025 – Dec 2026" },
    ],
    bullets: [
      "Co-lead planning and execution of Boston University's largest annual hackathon, an event for 300+ students.",
      "Authored the minute-by-minute Run of Show for the Fall 2025 hackathon with 300+ students, and hosted a mini-hackathon in the spring.",
    ],
  },
  {
    role: "Student Leadership Coach and State Consultant",
    company: "New Jersey Future Business Leaders of America",
    period: "Jul 2024 – present",
    group: "leadership",
    bullets: [
      "Facilitate the annual 4-day leadership training for 15 state officers, and serve as Elections Coordinator at the 2025 and 2026 State Leadership Conferences.",
    ],
  },
  {
    role: "Python Instructor",
    company: "Thinkland.ai",
    period: "Apr 2021 – Aug 2025",
    group: "leadership",
    bullets: [
      "Taught Python through object-oriented programming to 50+ students in grades 5–8. Recognized as a STAR Teacher, awarded to roughly 4–5% of instructors.",
    ],
  },
  {
    role: "Director of Training and Curriculum Development",
    company: "AiGoLearning",
    period: "Jan 2023 – Aug 2024",
    group: "leadership",
    bullets: ["Revamped training for 600+ teachers and led development of new AI and math curricula."],
  },
];
