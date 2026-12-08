export type ExperienceEntry = {
  role: string;
  company: string;
  period: string;
  bullets: string[];
};

export const experiences: ExperienceEntry[] = [
  {
    role: "Platform Engineer",
    company: "Livelo",
    period: "September 2026 - Present",
    bullets: [
      "Own ongoing maintenance and reliability of the booking, admin, and chat platforms built during the initial internship, supporting 50+ partner locations across production systems.",
    ],
  },
  {
    role: "Software Engineering Intern",
    company: "Livelo",
    period: "January 2026 - August 2026",
    bullets: [
      "Cut Livelo's monthly software costs from $1,800 to roughly $150 by building a full-stack booking system (React, TypeScript, Supabase) that replaced Shopify, HubSpot, and Zapier.",
      "Reduced manual processing time per booking from 30–45 minutes to 10 minutes by automating a workflow that previously required manual coordination across Asana, Shopify, and Zapier, covering 150–200+ orders/month.",
      "Built an admin platform (Supabase, Stripe, Postmark, Auth0) used by 50+ partner locations to manage pricing, inventory, bookings, and order flow, accelerating development with Claude Code.",
      "Built a real-time chat system (Ably) with persistence, notifications, read receipts, and file sharing in 2–3 weeks, launching to 50+ partner locations.",
    ],
  },
  {
    role: "Undergraduate Research Intern - Data Analytics",
    company: "PsychoLinguistics Lab, Boston University",
    period: "September 2025 - May 2026",
    bullets: [
      "Engineered 5 Moral Foundations Questionnaire subscores from 32 survey items using Python and pandas, filtering 320 raw survey responses down to 182 valid submissions.",
      "Compared moral foundation scores across a 26-person bilingual subsample (14 English, 12 Hindi speakers), finding English speakers scored higher on all 5 foundations, with results presented at the Eastern Psychological Conference.",
    ],
  },
  {
    role: "Undergraduate Researcher",
    company: "Human to Everything (H2X) Lab",
    period: "October 2025 - December 2025",
    bullets: [
      "Collected motion-capture sensor data across 5 dog studies and cleaned/edited JSON files for 100+ motion clips to support an ML model of canine kinematics.",
    ],
  },
  {
    role: "IT Support Technician",
    company: "Boston University IT Help Center",
    period: "August 2024 - Present",
    bullets: [
      "Resolve 15–25 hardware, software, and account support tickets per shift via phone, walk-in, and email, logging each in ServiceNow.",
      "Assist faculty with code debugging.",
    ],
  },
  {
    role: "Logistics Team",
    company: "BostonHacks",
    period: "January 2025 - Present",
    bullets: [
      "Authored the full Run of Show, a document detailing every minute of the Fall 2025 hackathon for 300+ students, coordinating workshop and vendor scheduling on a 3-person logistics team.",
      "Hosted a Mini-Hackathon to garner engagement.",
    ],
  },
  {
    role: "Student Leadership Coach & State Consultant",
    company: "New Jersey Future Business Leaders of America (FBLA)",
    period: "July 2024 - Present",
    bullets: [
      "Act as a liaison between State Staff and Officers while facilitating annual 4-day leadership training.",
      "Serve as the Elections Coordinator at the 2025 & 2026 NJ FBLA State Leadership Conferences.",
    ],
  },
  {
    role: "Python Instructor",
    company: "Thinkland.ai",
    period: "April 2021 - August 2025",
    bullets: [
      "Taught a Python curriculum spanning basics through object-oriented programming to 50+ students in grades 5–8 over 4 years, designing 1 applied project per term.",
      "Recognized as a STAR Teacher, awarded to roughly 4–5% of instructors, for curriculum quality and weekly family progress reporting.",
    ],
  },
  {
    role: "Director of Training & Curriculum Development",
    company: "AiGoLearning",
    period: "January 2023 - August 2024",
    bullets: [
      "Revamped training for 600+ teachers.",
      "Led the development of new AI and Math curricula.",
      "Managed leadership team restructuring and established a coding partnership for students in Tasmania.",
    ],
  },
];
