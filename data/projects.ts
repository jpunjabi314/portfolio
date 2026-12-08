export const categories = ["Livelo", "ML and systems", "Hardware", "Web apps"] as const;

export type Project = {
  id: string;
  category: (typeof categories)[number];
  title: string;
  summary: string;
  bullets: string[];
  image: string;
  imageLeft?: boolean;
  tags: string[];
  link?: string;
  linkLabel?: string;
};

export const projects: Project[] = [
  {
    id: "booking",
    category: "Livelo",
    title: "Livelo Booking Widget",
    summary: "Live production booking widget for Livelo, built solo during my internship and serving 50+ locations.",
    bullets: [
      "Embedded cross-origin via a lightweight JS snippet; customers book bike rentals with delivery/pickup, guided rides, and accessories.",
      "Supabase (Postgres + Deno Edge Functions) backs orders, inventory, and pricing.",
      "Auth0 passwordless OTP login, Stripe Elements payments (a dev-token-gated test mode runs alongside live production keys), Postmark confirmation emails, and Mezmo client-side error logging.",
      "Deployed on Vercel, with main as the auto-deploying production branch.",
      "Source code is under NDA and cannot be shared.",
    ],
    image: "/images/booking-widget.png",
    tags: ["React", "TypeScript", "Vite", "Supabase", "Deno Edge Functions", "Auth0", "Stripe", "Postmark", "Mezmo", "Vercel"],
    link: "https://booking.livelo.cc/sydney",
  },
  {
    id: "admin",
    category: "Livelo",
    title: "Livelo Admin Site",
    summary: "Internal admin dashboard for Livelo's multi-city bike-rental operations, built to match a locked design mockup pixel-for-pixel.",
    bullets: [
      "Order management: list, detail, status lifecycle, cancellations, and New/Edit Order wizards.",
      "Product/variant/fleet-unit catalogue with ROI tracking.",
      "Full location configuration (delivery, pickup, couriers, guides, commissions), plus events and special dates, dashboards, and reports.",
      "Live chat and inbox spanning admin, partner, guide, and customer roles.",
      "Integrates Stripe, Postmark, Twilio, and Nominatim, with role-based access for admin/partner/investor/guide staff.",
      "Built in phases against a real Supabase schema, each verified live before moving on. Internal tool under NDA.",
    ],
    image: "/images/livelo-admin-site.png",
    imageLeft: true,
    tags: ["Next.js", "React", "TypeScript", "Supabase", "Stripe", "Postmark", "Twilio", "Nominatim"],
  },
  {
    id: "portal",
    category: "Livelo",
    title: "Livelo Customer Portal",
    summary: "Production self-service portal built solo, end-to-end, replacing a support-inbox-only experience with a full app backed by live data.",
    bullets: [
      "Passwordless Auth0 magic-link sign-in with a custom HMAC-signed portal session token. No passwords exist in the system, including one-click login from transactional emails.",
      "Booking detail built from a real 12-stage fulfillment pipeline, with client-generated calendar invites (.ics) and receipts.",
      "Real-time support chat (Ably) with per-role avatars and read receipts, deep-linkable from any booking.",
      "Four-tier loyalty program (Stagiaire, Rouleur, Pro, Legend) computed server-side in Postgres, with redeemable coupons/credit and full redemption history.",
      "Rider profile and garage, a six-step post-trip feedback wizard, and an embeddable iframe mode for the marketing site.",
      "~18 Supabase Edge Functions (Deno) share a hand-rolled, enumeration-safe auth layer; strict TypeScript, ESLint, and Vitest with a clean CI pipeline.",
      "Built strictly against the real Postgres schema. UI with no real backend (e.g. change password) was omitted rather than shipped as a dead button.",
    ],
    image: "/images/my-livelo-app.png",
    tags: ["React", "TypeScript", "Vite", "React Router", "Supabase", "Deno Edge Functions", "Auth0", "Ably", "Tailwind CSS"],
    link: "https://my.livelo.cc",
  },
  {
    id: "noogie",
    category: "ML and systems",
    title: "Noogie – Best Design @ PennApps XXVI",
    summary: "AI-powered news platform delivering unbiased summaries and interactive visualizations, built with a team of 3.",
    bullets: [
      "Built scalable APIs and data pipelines to scrape, process, and normalize 500+ articles daily, with robust error handling.",
      "Developed a vector-similarity clustering algorithm to group daily articles by topic.",
      "Integrated OpenAI's API and custom classification models to cluster content, improving performance and UX.",
    ],
    image: "/images/noogie.png",
    tags: ["Python", "TypeScript", "React", "Supabase", "d3.js", "OpenAI API"],
    link: "https://github.com/ruslannnn2/noogie",
  },
  {
    id: "deepverify",
    category: "ML and systems",
    title: "DeepVerify",
    summary: "Backend proxy that intercepts media in transit and flags deepfakes with a live authenticity score before content reaches users.",
    bullets: [
      "Built a Rust reverse proxy with an asynchronous scoring pipeline in front of a self-hosted detector, decoupling media delivery from deepfake scoring.",
      "Resolves a verification badge in ~2,000ms via an asynchronous background job, with results synced through Supabase.",
      "Diagnosed a critical recall failure (0% recall) and swapped in a CLIP-based classifier, reaching 94% recall and 79% accuracy on a 100-image test set.",
      "Integrated a WebAssembly verification badge, a Cloudflare Worker, and a real-time React dashboard to surface results client-side without adding latency.",
    ],
    image: "/images/deep-verify.png",
    tags: ["Rust", "TypeScript", "React", "WebAssembly", "Supabase", "Cloudflare Workers"],
    link: "https://github.com/jpunjabi314/deep-verify",
  },
  {
    id: "plotter",
    category: "ML and systems",
    title: "Global Origins Plotter",
    summary: "Qt-based map app that plots where people come from on an interactive world map.",
    bullets: [
      "Loads a dataset of people from a CSV and displays each person's region of origin as dots on the map.",
      "Map rendered with Qt Location + QML; the backend is written in C++.",
    ],
    image: "/images/plotter.png",
    tags: ["C++", "QML", "Qt"],
    link: "https://github.com/jpunjabi314/Global-Origins-Plotter",
  },
  {
    id: "sorter",
    category: "Hardware",
    title: "Color Sorter",
    summary: "Fully automated candy-sorting device (\"Robo Rainbow\") built with a team of 4 for an engineering design course, delivered within a $200 budget.",
    bullets: [
      "Sorts a full box of Skittles (~22 candies) in about 2 minutes in a 12 × 18 in. footprint, well under the client's 25 × 25 in. limit.",
      "Hardware: TCS34725 color sensor (reads brightness as well as color, which separated similar colors like yellow and orange), a 28-BYJ48 stepper motor with ULN2003 driver, an SG90 servo, a 16×2 LCD, and an Arduino Uno programmed in C++.",
      "Solved the hardest software problem, robust color classification, by switching to normalized sensor values.",
      "Housing designed in CAD and built with 3D printing, laser cutting, and a mitersaw; color-labeled compartments and an LCD readout support color-blind users.",
      "Evaluated honestly: accuracy held for about the first minute, then degraded as the motors ran and became unstable by 4 minutes. The report analyzes why and proposes fixes.",
    ],
    image: "/images/sorter.jpeg",
    tags: ["C++", "Arduino", "CAD", "TinkerCad", "3D Printing"],
    link: "/reports/color-sorter-report.pdf",
    linkLabel: "View Project Report",
  },
  {
    id: "sensor",
    category: "Hardware",
    title: "Temperature Sensor Box",
    summary: "Room temperature monitor with a live LCD readout and an alarm outside an 80ºF–90ºF comfort range, designed and built end-to-end.",
    bullets: [
      "Built around an Arduino microcontroller, TMP36 sensor, 2×16 LCD, red/green LEDs, a piezo buzzer, and a 9V battery with a rocker switch.",
      "The red LED blinks and the buzzer sounds when the temperature leaves the 80ºF–90ºF range.",
      "Assembled with soldering, twist nuts, and spade connectors inside a CAD-designed ABS enclosure with a 3D-printed battery holder.",
      "Evaluated its own limits: about 6 hours of battery life, loose-wiring risk, and a bulky size. The report proposes a rechargeable battery, smaller and sturdier materials, and tidier wiring.",
      "An introduction to engineering practice: sketching, CAD, soldering, circuit assembly, and microcontroller programming.",
    ],
    image: "/images/tempsensor.png",
    tags: ["Arduino", "C++", "OnShape", "Circuit Design", "Soldering"],
    link: "/reports/temperature-sensor-box-report.pdf",
    linkLabel: "View Project Report",
  },
  {
    id: "typing",
    category: "Web apps",
    title: "Typing Wars",
    summary: "Single- and multi-player typing game with real-time scoring and AI-powered feedback.",
    bullets: [
      "Smooth UI transitions and responsive gameplay.",
      "Firebase Authentication and Firestore handle user management, high score persistence, and game history.",
      "AI-powered feedback and performance analytics with the OpenAI API.",
    ],
    image: "/images/typewars.png",
    tags: ["JavaScript", "Node.js", "Firebase", "OpenAI API", "HTML", "CSS"],
    link: "https://github.com/jpunjabi314/TypingWars",
  },
  {
    id: "eduquest",
    category: "Web apps",
    title: "EduQuest",
    summary: "Classroom engagement platform where teachers reward students to boost participation.",
    bullets: [
      "Leaderboards, prize redemption, and progress tracking to gamify learning.",
      "Scalable, maintainable, and responsive web app built with modern frontend practices.",
    ],
    image: "/images/eduquest.png",
    tags: ["TypeScript", "Next.js", "CSS"],
    link: "https://github.com/jpunjabi314/eduquest",
  },
];

export function project(id: string): Project {
  const found = projects.find((p) => p.id === id);
  if (!found) throw new Error(`Unknown project: ${id}`);
  return found;
}
