import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Affiliate Disclosure (FTC Compliance)",
  description: `Full affiliate disclosure and editorial independence statement for ${SITE_CONFIG.name}.`,
};

export default function DisclosurePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-950">
        Affiliate Disclosure
      </h1>
      <p className="mt-2 text-xs text-slate-500">
        Last updated: {SITE_CONFIG.lastPricingAudit}
      </p>

      <div className="mt-6 space-y-5 rounded-2xl border border-slate-200 bg-white p-6 text-sm leading-relaxed text-slate-700 sm:p-8">
        <p>
          In accordance with the Federal Trade Commission (FTC) guidelines regarding
          endorsements and testimonials, please be aware that{" "}
          <strong>{SITE_CONFIG.name}</strong> participates in affiliate marketing
          programs with software and infrastructure providers featured on this site,
          including but not limited to Make.com, Hostinger, n8n, ElevenLabs, and Fliki.
        </p>
        <p>
          This means that when you click certain outbound links marked as partner or
          sponsored links and sign up for a paid plan or service, we may receive a
          referral commission at <strong>no additional cost to you</strong>.
        </p>
        <h2 className="pt-2 text-base font-bold text-slate-950">
          Editorial & Mathematical Independence
        </h2>
        <p>
          Affiliate relationships never influence the mathematical outputs of our
          calculators. All pricing estimates are computed purely from publicly published
          tier schedules and the workload parameters you enter. We frequently recommend
          lower-cost plans or free alternatives whenever the math favors them.
        </p>
        <p>
          Always verify final pricing directly on the vendor&apos;s official checkout page
          before purchasing, as SaaS companies periodically update plan limits, regional
          taxes, and promotional rates.
        </p>
      </div>
    </div>
  );
}
