/**
 * Centralized Affiliate Link Configuration
 * ----------------------------------------
 * Replace each `url` below with your personal affiliate tracking link once approved.
 * Every outbound partner link across the entire site automatically pulls from this file
 * and renders with `rel="sponsored noopener noreferrer"`.
 */

export interface AffiliatePartner {
  id: string;
  name: string;
  shortName: string;
  tagline: string;
  /** Replace with your PartnerStack / Impact / Rewardful / direct affiliate URL */
  url: string;
  ctaLabel: string;
  badge?: string;
  commissionNote: string;
  network: string;
}

export const AFFILIATES = {
  make: {
    id: "make",
    name: "Make.com",
    shortName: "Make",
    tagline: "Visual workflow automation with granular credit pricing",
    // TODO: Replace with your Make.com Affiliate URL (35% recurring for 12 months)
    url: "https://www.make.com/en/register?utm_source=kairotools&utm_medium=calculator",
    ctaLabel: "Start Free on Make.com",
    badge: "Best Balance",
    commissionNote: "35% recurring for 12 months",
    network: "Make Affiliate Dashboard (Wise payout)",
  },
  hostinger: {
    id: "hostinger",
    name: "Hostinger VPS",
    shortName: "Hostinger KVM",
    tagline: "1-click Docker n8n templates on NVMe KVM servers",
    // TODO: Replace with your Hostinger Affiliate URL (40%-60% per sale)
    url: "https://www.hostinger.com/vps/n8n-hosting?utm_source=kairotools&utm_medium=calculator",
    ctaLabel: "Deploy n8n on Hostinger VPS",
    badge: "Lowest Cost at Scale",
    commissionNote: "40%-60% per VPS sale",
    network: "Hostinger Affiliate / Impact",
  },
  n8n: {
    id: "n8n",
    name: "n8n Cloud",
    shortName: "n8n Cloud",
    tagline: "Execution-based pricing with unlimited steps & users",
    // TODO: Replace with your n8n Affiliate URL (30% recurring via PartnerStack/direct)
    url: "https://n8n.io/pricing/?utm_source=kairotools&utm_medium=calculator",
    ctaLabel: "Try n8n Cloud Free",
    badge: "Best for AI Agents",
    commissionNote: "Recurring SaaS referral",
    network: "n8n Partner Program",
  },
  zapier: {
    id: "zapier",
    name: "Zapier",
    shortName: "Zapier",
    tagline: "7,000+ native integrations with easiest non-technical setup",
    url: "https://zapier.com/pricing?utm_source=kairotools&utm_medium=calculator",
    ctaLabel: "View Zapier Plans",
    commissionNote: "Reference benchmark",
    network: "Direct",
  },
  elevenlabs: {
    id: "elevenlabs",
    name: "ElevenLabs",
    shortName: "ElevenLabs",
    tagline: "Industry-standard realistic AI voices & instant voice cloning",
    // TODO: Replace with your ElevenLabs PartnerStack URL (22% recurring 12 mos, 90-day cookie)
    url: "https://elevenlabs.io/pricing?utm_source=kairotools&utm_medium=calculator",
    ctaLabel: "Try ElevenLabs Free",
    badge: "Best Voice Realism",
    commissionNote: "22% recurring for 12 months (90-day cookie)",
    network: "PartnerStack (Airwallex VN bank / PayPal)",
  },
  fliki: {
    id: "fliki",
    name: "Fliki",
    shortName: "Fliki",
    tagline: "All-in-one script-to-video + AI voice & stock media engine",
    // TODO: Replace with your Fliki Affiliate URL (30% lifetime recurring!)
    url: "https://fliki.ai/pricing?utm_source=kairotools&utm_medium=calculator",
    ctaLabel: "Try Fliki Free",
    badge: "Best All-in-One Video",
    commissionNote: "30% lifetime recurring",
    network: "Fliki Affiliate Program (PayPal)",
  },
} as const satisfies Record<string, AffiliatePartner>;

export type AffiliateKey = keyof typeof AFFILIATES;
