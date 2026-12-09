export interface ExperienceWorkflow {
  id: string;
  label: string;
  title: string;
  summary: string;
  deliverables: string[];
  stack: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  badge: string;
  description: string;
  keyPoints: string[];
  stack: string[];
  workflows: ExperienceWorkflow[];
}

export const experienceData: ExperienceItem[] = [
  {
    id: "makkmal-freelance-dev",
    role: "Freelance Full-Stack Developer",
    organization: "MAKKMAL (makkmal.com)",
    period: "Jul 2026 — Present",
    badge: "Work Experience",
    description:
      "Translated business requirements into end-to-end e-commerce workflows across user authentication, shopping cart, checkout, payment processing, order management, administration, and usability/feature improvements across frontend, backend, database, and third-party integrations.",
    keyPoints: [
      "User Authentication & Cart: Built multi-provider OAuth (Google, Facebook, Amazon) with 6-digit email OTP fallback, session handling, and persistent cart flows",
      "Checkout, Payments & Order Management: Engineered checkout, payment processing, order lifecycle management, and admin operational controls across Next.js/React and Python/Flask",
      "Third-Party & Platform Improvements: Integrated Meta WhatsApp Cloud API order alerts, Hostinger transactional email flows, and database/API usability upgrades",
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Python",
      "Flask",
      "PostgreSQL",
      "OAuth & OTP",
      "WhatsApp Cloud API",
    ],
    workflows: [
      {
        id: "overview",
        label: "Overview",
        title: "End-to-End E-Commerce Platform Engineering",
        summary:
          "Owned full-stack feature delivery for MAKKMAL, translating business and operational requirements into reliable customer-facing storefronts, backend APIs, and automated notifications.",
        deliverables: [
          "Translated business requirements into user authentication, shopping cart, checkout, payment processing, order management, and admin workflows",
          "Delivered continuous usability and feature improvements across Next.js/React frontend, Python/Flask backend, database schemas, and third-party integrations",
          "Maintained production stability across customer onboarding, order fulfillment, and transactional messaging",
        ],
        stack: [
          "Next.js",
          "React",
          "TypeScript",
          "Python",
          "Flask",
          "PostgreSQL",
        ],
      },
      {
        id: "auth-cart-checkout",
        label: "Auth, Cart & Checkout",
        title: "Authentication, Shopping Cart & Checkout Flows",
        summary:
          "Engineered frictionless customer sign-in, persistent cart state, and conversion-ready checkout and payment processing flows.",
        deliverables: [
          "Implemented multi-provider OAuth (Google, Facebook, Amazon) paired with a 6-digit email OTP fallback for reliable account access",
          "Built shopping cart state synchronization, pricing/quantity validation, and checkout step progression",
          "Integrated payment processing workflows with clear transaction state handling and error recovery",
        ],
        stack: [
          "Google OAuth",
          "Facebook OAuth",
          "Amazon OAuth",
          "Email OTP",
          "Payment Gateway",
          "REST APIs",
        ],
      },
      {
        id: "orders-admin",
        label: "Orders & Admin",
        title: "Order Lifecycle Management & Administration",
        summary:
          "Built structured order management pipelines and administrative controls to streamline fulfillment and operational visibility.",
        deliverables: [
          "Designed order lifecycle tracking from checkout confirmation through fulfillment and status updates",
          "Developed admin management interfaces for monitoring orders, customer records, and store operations",
          "Implemented server-side validation and structured database queries to keep order states consistent",
        ],
        stack: [
          "Order Management",
          "Admin Workflows",
          "Python",
          "Flask",
          "PostgreSQL",
          "SQL",
        ],
      },
      {
        id: "fullstack-integrations",
        label: "Full-Stack & Integrations",
        title: "Messaging, Shipping & Cross-Stack Optimization",
        summary:
          "Connected external communication and logistics services while improving frontend responsiveness, backend APIs, and database reliability.",
        deliverables: [
          "Integrated Meta WhatsApp Cloud API for real-time order alerts and customer notifications",
          "Configured Hostinger transactional email workflows for OTP verification and order updates",
          "Executed usability, API, and database schema improvements across the full Next.js and Flask stack",
        ],
        stack: [
          "Meta WhatsApp Cloud API",
          "Hostinger Email",
          "Shipping APIs",
          "Next.js",
          "Flask",
          "Database Tuning",
        ],
      },
    ],
  },
];
