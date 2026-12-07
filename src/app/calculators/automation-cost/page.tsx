import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AffiliateDisclosureBar } from "@/components/AffiliateDisclosureBar";
import { AutomationCalculator } from "@/components/AutomationCalculator";
import { COMPARISON_GUIDES } from "@/data/comparisons";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Zapier vs Make.com vs n8n Cost Calculator (2026 Pricing)",
  description:
    "Free interactive workflow automation cost calculator. Compare Zapier tasks, Make.com credits, n8n Cloud executions, and self-hosted n8n on Hostinger VPS with hidden maintenance TCO.",
};

const FAQS = [
  {
    q: "Why does Zapier cost so much more than Make.com and n8n on multi-step workflows?",
    a: "Zapier bills per action step (Task) and Make bills per module (Credit). A 10-step AI or CRM workflow running 5,000 times/month consumes 45,000 Zapier tasks (~$289/mo annual) or 50,000 Make credits (~$130/mo), whereas n8n bills only 5,000 executions (~$54/mo Cloud or ~$8.79/mo self-hosted).",
  },
  {
    q: "Does this calculator include hidden self-hosting maintenance costs?",
    a: "Yes. Check the 'Factor in Hidden VPS Maintenance Time' box to include your monthly DevOps hours multiplied by your hourly rate. At low volumes (<2,500 runs/mo), Make.com or n8n Cloud often wins on total cost of ownership.",
  },
  {
    q: "Which Hostinger VPS KVM plan do I need for self-hosted n8n?",
    a: "KVM 1 (4GB RAM, ~$6.49/mo promo) works well for solo builders up to ~25K light executions/month. KVM 2 (8GB RAM, ~$8.79/mo promo) is the recommended sweet spot for agencies, webhook bursts, and AI agent pipelines.",
  },
];

export default function AutomationCostPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <AffiliateDisclosureBar />

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="max-w-3xl">
          <span className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
            Updated {SITE_CONFIG.lastPricingAudit}
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            Zapier vs Make.com vs n8n Cost Calculator
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Stop guessing how billing units translate into real monthly invoices. Adjust
            your monthly runs, workflow complexity, and optional VPS maintenance hours
            below to see exact 2026 totals across all four architectures.
          </p>
        </div>

        <div className="mt-8">
          <AutomationCalculator />
        </div>

        {/* Billing Unit Reference Table */}
        <section className="mt-14 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <h2 className="text-xl font-bold text-slate-950">
            How Automation Billing Units Actually Differ in 2026
          </h2>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">
                  <th className="py-3 pr-4">Platform</th>
                  <th className="py-3 pr-4">Billing Unit</th>
                  <th className="py-3 pr-4">What Costs $0</th>
                  <th className="py-3">Biggest Cost Trap</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                <tr>
                  <td className="py-3.5 pr-4 font-semibold text-slate-950">Zapier</td>
                  <td className="py-3.5 pr-4">Per Task (Action Step)</td>
                  <td className="py-3.5 pr-4">Triggers, Filters, Paths, Formatters</td>
                  <td className="py-3.5">Multi-step AI chains & team seat upgrades</td>
                </tr>
                <tr>
                  <td className="py-3.5 pr-4 font-semibold text-slate-950">Make.com</td>
                  <td className="py-3.5 pr-4">Per Credit (Every Module)</td>
                  <td className="py-3.5 pr-4">Routers & Error Handlers</td>
                  <td className="py-3.5">Frequent polling triggers & array loops</td>
                </tr>
                <tr>
                  <td className="py-3.5 pr-4 font-semibold text-slate-950">n8n Cloud</td>
                  <td className="py-3.5 pr-4">Per Complete Execution</td>
                  <td className="py-3.5 pr-4">All internal steps, loops & unlimited users</td>
                  <td className="py-3.5">Very high frequency 1-step webhook bursts</td>
                </tr>
                <tr>
                  <td className="py-3.5 pr-4 font-semibold text-slate-950">
                    n8n Self-Hosted
                  </td>
                  <td className="py-3.5 pr-4">Flat Server Rent (VPS)</td>
                  <td className="py-3.5 pr-4">Unlimited executions, steps & users</td>
                  <td className="py-3.5">Under-provisioning RAM (&lt;4GB) or skipping backups</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Related Comparison Guides */}
        <section className="mt-12">
          <h2 className="text-xl font-bold text-slate-950">
            Related Automation Pricing Breakdowns
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {COMPARISON_GUIDES.filter((g) => g.calculatorType === "automation").map(
              (guide) => (
                <Link
                  key={guide.slug}
                  href={`/compare/${guide.slug}`}
                  className="group rounded-xl border border-slate-200 bg-white p-4 transition-all hover:border-slate-300 hover:shadow-sm"
                >
                  <span className="text-[11px] font-semibold text-emerald-700">
                    {guide.badge}
                  </span>
                  <h3 className="mt-1 text-sm font-bold text-slate-950 group-hover:text-blue-700">
                    {guide.title}
                  </h3>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-slate-600">
                    Read breakdown <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              )
            )}
          </div>
        </section>

        {/* FAQ */}
        <section className="mt-12 space-y-4">
          <h2 className="text-xl font-bold text-slate-950">
            Frequently Asked Questions
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            {FAQS.map((item) => (
              <div
                key={item.q}
                className="rounded-xl border border-slate-200 bg-white p-5"
              >
                <h3 className="text-sm font-bold text-slate-950">{item.q}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
