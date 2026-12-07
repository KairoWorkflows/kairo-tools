import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AffiliateDisclosureBar } from "@/components/AffiliateDisclosureBar";
import { AutomationCalculator } from "@/components/AutomationCalculator";
import { COMPARISON_GUIDES } from "@/data/comparisons";
import { SITE_CONFIG } from "@/config/site";

const TOOL_INDEX = [
  {
    href: "/calculators/automation-cost",
    code: "01",
    title: "Automation Cost",
    meta: "4 platforms",
    desc: "Zapier tasks vs Make.com credits vs n8n Cloud executions vs Hostinger KVM VPS + maintenance TCO.",
  },
  {
    href: "/calculators/llm-api-cost",
    code: "02",
    title: "LLM API Pricing",
    meta: "13 models",
    desc: "OpenAI GPT-6.2, Claude 5.5, Gemini 4 & DeepSeek V4 with prompt caching & 50% Batch API discounts.",
  },
  {
    href: "/calculators/ai-voice-video",
    code: "03",
    title: "Voice & Video Cost",
    meta: "+35% retakes",
    desc: "ElevenLabs character credits vs Fliki video minutes vs freelance studio benchmarks.",
  },
  {
    href: "/calculators/automation-roi",
    code: "04",
    title: "ROI & Payback",
    meta: "Days to ROI",
    desc: "Reclaimed team hours, net annual savings, and exact setup payback period in days.",
  },
];

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: `${SITE_CONFIG.name} — AI & Automation Cost Calculator`,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    description: SITE_CONFIG.description,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AffiliateDisclosureBar />

      {/* Tight Swiss Header + Immediate Above-the-Fold Split Workbench */}
      <section className="mx-auto max-w-6xl px-4 pb-10 pt-6 sm:px-6 sm:pt-8">
        <div className="max-w-2xl">
          <h1 className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
            AI &amp; Automation SaaS Cost Calculators
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600">
            Compare real unit economics across Zapier, Make.com, n8n, LLM APIs, and AI
            media tools before upgrading. Every calculation runs locally in your browser.
          </p>
        </div>

        <div className="mt-6">
          <AutomationCalculator
            initialRuns={10000}
            initialSteps={6}
            initialBilling="annual"
            compact
          />
        </div>
      </section>

      {/* Monochrome Tool Index */}
      <section className="border-t border-zinc-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <div className="flex items-baseline justify-between">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500">
              All Calculators
            </h2>
            <span className="font-mono text-[11px] text-zinc-400">
              4 interactive models
            </span>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {TOOL_INDEX.map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                className="group flex flex-col justify-between rounded-lg border border-zinc-200 bg-white p-4 transition-colors hover:border-zinc-950"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className="text-zinc-400">{tool.code}</span>
                    <span className="text-zinc-500">{tool.meta}</span>
                  </div>
                  <h3 className="mt-2 text-sm font-bold text-zinc-950">
                    {tool.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">
                    {tool.desc}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-zinc-900 group-hover:text-emerald-700">
                  Open <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Benchmarks Directory Preview */}
      <section className="border-t border-zinc-200">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <div className="flex items-baseline justify-between">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500">
              2026 Pricing Benchmarks
            </h2>
            <Link
              href="/compare"
              className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-700 hover:text-zinc-950"
            >
              All {COMPARISON_GUIDES.length} guides <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {COMPARISON_GUIDES.slice(0, 8).map((guide) => (
              <Link
                key={guide.slug}
                href={`/compare/${guide.slug}`}
                className="group flex flex-col justify-between rounded-lg border border-zinc-200 bg-white p-4 transition-colors hover:border-zinc-400"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wide">
                    <span className="text-zinc-400">{guide.category}</span>
                    <span className="text-emerald-700">{guide.badge}</span>
                  </div>
                  <h3 className="mt-2 text-[13px] font-semibold leading-snug text-zinc-950 group-hover:text-zinc-700">
                    {guide.title}
                  </h3>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-medium text-zinc-500 group-hover:text-zinc-950">
                  Compare <ArrowRight className="h-3 w-3" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Transparent Audit Ledger (Replaces AI-slop dark marketing banner) */}
      <section className="border-t border-zinc-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Pricing Audit &amp; Formulas
            </h2>
            <Link
              href="/about"
              className="text-xs font-medium text-zinc-600 underline underline-offset-2 hover:text-zinc-950"
            >
              Read full methodology →
            </Link>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[540px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-zinc-200 font-mono text-[11px] text-zinc-400">
                  <th className="py-2 pr-4 font-medium">CATEGORY</th>
                  <th className="py-2 pr-4 font-medium">UNIT MODELED</th>
                  <th className="py-2 pr-4 font-medium">HIDDEN COST FACTORED</th>
                  <th className="py-2 font-medium">LAST VERIFIED</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 text-zinc-700">
                <tr>
                  <td className="py-2.5 pr-4 font-semibold text-zinc-950">
                    Workflow Automation
                  </td>
                  <td className="py-2.5 pr-4">
                    Tasks (Zapier) · Credits (Make) · Executions (n8n)
                  </td>
                  <td className="py-2.5 pr-4">VPS maintenance hrs/mo × rate</td>
                  <td className="py-2.5 font-mono text-zinc-500">
                    {SITE_CONFIG.lastPricingAudit}
                  </td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 font-semibold text-zinc-950">
                    LLM APIs (13 models)
                  </td>
                  <td className="py-2.5 pr-4">
                    Input / Cached / Output per 1M tokens
                  </td>
                  <td className="py-2.5 pr-4">Prompt cache hit % + 50% Batch API</td>
                  <td className="py-2.5 font-mono text-zinc-500">
                    {SITE_CONFIG.lastPricingAudit}
                  </td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 font-semibold text-zinc-950">
                    AI Voice &amp; Video
                  </td>
                  <td className="py-2.5 pr-4">
                    Characters (ElevenLabs) · Credits (Fliki)
                  </td>
                  <td className="py-2.5 pr-4">+35% script retake regeneration buffer</td>
                  <td className="py-2.5 font-mono text-zinc-500">
                    {SITE_CONFIG.lastPricingAudit}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
