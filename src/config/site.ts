export const SITE_CONFIG = {
  name: "KairoTools",
  brandParent: "Kairo AI",
  tagline: "Interactive AI & Automation Cost Calculators",
  description:
    "Compare real-world pricing for Zapier, Make.com, n8n (Cloud & Self-Hosted VPS), ElevenLabs, and Fliki. 100% free interactive calculators with verified 2026 tiers and honest hidden-cost modeling.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://kairo-tools-one.vercel.app",
  twitterHandle: "@KairoWorkflows",
  twitterUrl: "https://x.com/KairoWorkflows",
  lastPricingAudit: "December 2026",
  contactEmail: "hello@kairotools.io",
} as const;
