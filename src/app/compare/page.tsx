import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AffiliateDisclosureBar } from "@/components/AffiliateDisclosureBar";
import { COMPARISON_GUIDES } from "@/data/comparisons";

export const metadata: Metadata = {
  title: "20 AI, LLM API & Automation Pricing Comparisons (2026 Guides)",
  description:
    "20 side-by-side 2026 cost comparisons for Zapier, Make.com, n8n, Hostinger VPS, OpenAI GPT-6.2, Claude 5.5, Gemini 4, DeepSeek, ElevenLabs, and Fliki—each with a pre-configured calculator.",
};

const CATEGORIES = ["Automation", "LLM API", "AI Media", "Self-Hosting"] as const;

export default function CompareIndexPage() {
  return (
    <>
      <AffiliateDisclosureBar />
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="max-w-3xl">
          <span className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
            {COMPARISON_GUIDES.length} Interactive Benchmarks • 2026 Verified
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            2026 SaaS & LLM Cost Comparisons
          </h1>
          <p className="mt-3 text-base text-slate-600">
            Every guide below includes a pre-configured interactive calculator tuned to a
            real workload volume so you can verify the exact dollar difference yourself.
          </p>
        </div>

        {/* Category jump links */}
        <div className="mt-6 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const count = COMPARISON_GUIDES.filter((g) => g.category === cat).length;
            return (
              <a
                key={cat}
                href={`#${cat.toLowerCase().replace(/\s+/g, "-")}`}
                className="rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-400 hover:text-slate-950"
              >
                {cat} ({count})
              </a>
            );
          })}
        </div>

        <div className="mt-10 space-y-12">
          {CATEGORIES.map((cat) => {
            const items = COMPARISON_GUIDES.filter((g) => g.category === cat);
            return (
              <section
                key={cat}
                id={cat.toLowerCase().replace(/\s+/g, "-")}
                className="scroll-mt-24"
              >
                <div className="flex items-baseline justify-between border-b border-slate-200 pb-3">
                  <h2 className="text-xl font-bold text-slate-950">{cat}</h2>
                  <span className="text-xs font-medium text-slate-500">
                    {items.length} interactive guides
                  </span>
                </div>
                <div className="mt-5 grid gap-5 md:grid-cols-2">
                  {items.map((guide) => (
                    <Link
                      key={guide.slug}
                      href={`/compare/${guide.slug}`}
                      className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded-md bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-slate-700">
                            {guide.category}
                          </span>
                          <span className="text-xs font-semibold text-emerald-700">
                            {guide.badge}
                          </span>
                        </div>
                        <h3 className="mt-3 text-base font-bold text-slate-950 group-hover:text-blue-700">
                          {guide.title}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-slate-600">
                          {guide.heroSummary}
                        </p>
                      </div>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-950 group-hover:text-emerald-700">
                        Open interactive breakdown <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </Link>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </>
  );
}
