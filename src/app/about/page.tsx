import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "About & Pricing Methodology",
  description:
    "How KairoTools audits SaaS pricing tiers, models billing units across Zapier, Make.com, n8n, ElevenLabs, and Fliki, and stays independent.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-950">
        About {SITE_CONFIG.name} & Pricing Methodology
      </h1>
      <p className="mt-4 text-base leading-relaxed text-slate-600">
        {SITE_CONFIG.name} is an independent suite of free, client-side software cost
        calculators maintained by <strong>{SITE_CONFIG.brandParent}</strong> (
        <a
          href={SITE_CONFIG.twitterUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-slate-950"
        >
          {SITE_CONFIG.twitterHandle}
        </a>
        ). Our goal is simple: help solo builders, agencies, and creators calculate true
        SaaS costs before getting locked into expensive per-task or credit-based tiers.
      </p>

      <div className="mt-8 space-y-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <section>
          <h2 className="text-lg font-bold text-slate-950">
            1. Direct Pricing Schedule Audits ({SITE_CONFIG.lastPricingAudit})
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Every tier in our calculators is verified against publicly published pricing
            pages from Zapier, Make.com, n8n, Hostinger, ElevenLabs, and Fliki. Where
            vendors price in EUR (such as n8n Cloud), we convert to USD at prevailing
            market rates for apples-to-apples comparison.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-950">
            2. Unit-Accurate Modeling
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Comparing &ldquo;10,000 tasks&rdquo; to &ldquo;10,000 credits&rdquo; or
            &ldquo;10,000 executions&rdquo; 1:1 is misleading. Our engine explicitly
            accounts for free triggers on Zapier, per-module credit consumption on
            Make.com, and execution-level billing on n8n.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-950">
            3. Honest Hidden-Cost Modeling
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Self-hosting is never truly &ldquo;free&rdquo; if you spend two hours a month
            patching servers, and AI voice generation rarely takes a single take. That is
            why our tools include explicit toggles for VPS maintenance labor and voice
            regeneration buffers.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-950">
            4. How We Keep {SITE_CONFIG.name} Free
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            We never gate calculators behind logins or paywalls. Instead, when you click
            a partner link to start a free trial or purchase a plan, we may earn an
            affiliate commission at zero additional cost to you. Our math formulas are
            strictly deterministic and never biased by commission rates. Read our{" "}
            <Link href="/disclosure" className="underline hover:text-slate-950">
              full FTC Affiliate Disclosure
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
