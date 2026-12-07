import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy for ${SITE_CONFIG.name}. All calculators run 100% locally in your browser.`,
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-950">
        Privacy Policy
      </h1>
      <p className="mt-2 text-xs text-slate-500">
        Last updated: {SITE_CONFIG.lastPricingAudit}
      </p>

      <div className="mt-6 space-y-5 rounded-2xl border border-slate-200 bg-white p-6 text-sm leading-relaxed text-slate-700 sm:p-8">
        <p>
          <strong>{SITE_CONFIG.name}</strong> respects your privacy. All interactive cost
          and ROI calculators on this website execute{" "}
          <strong>100% locally inside your web browser</strong>. We do not require user
          accounts, logins, or email addresses, and we do not transmit or store the
          numbers you enter into our calculators on any server.
        </p>
        <h2 className="pt-2 text-base font-bold text-slate-950">
          Outbound Partner Links
        </h2>
        <p>
          When you choose to click an outbound link to a third-party software provider
          (such as Make.com, Hostinger, n8n, ElevenLabs, or Fliki), that external website
          may set referral attribution cookies in accordance with its own privacy policy.
        </p>
        <h2 className="pt-2 text-base font-bold text-slate-950">
          Aggregate Analytics
        </h2>
        <p>
          Our hosting provider (Vercel / Cloudflare Pages) may collect anonymized,
          aggregated traffic metrics (such as page views and country-level counts) to
          maintain site uptime and performance without storing personally identifiable
          information.
        </p>
      </div>
    </div>
  );
}
