import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  Cpu,
  Mic,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { AffiliateDisclosureBar } from "@/components/AffiliateDisclosureBar";
import { AutomationCalculator } from "@/components/AutomationCalculator";
import { COMPARISON_GUIDES } from "@/data/comparisons";
import { SITE_CONFIG } from "@/config/site";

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

      {/* Hero Section */}
      <section className="border-b border-slate-200/80 bg-white">
        <div className="mx-auto max-w-6xl px-4 pb-12 pt-10 sm:px-6 sm:pt-14">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Pricing Verified {SITE_CONFIG.lastPricingAudit} • 100% Free & No Login
            </div>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl sm:leading-[1.1]">
              Stop overpaying for{" "}
              <span className="underline decoration-emerald-400 decoration-4 underline-offset-4">
                AI & automation
              </span>{" "}
              software.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              Tasks, credits, executions, VPS maintenance, voice retakes—SaaS pricing
              pages hide what your stack actually costs at scale. Plug in your real
              monthly numbers below and see the honest math in seconds.
            </p>
          </div>

          {/* Live Flagship Calculator Embedded Right on Home */}
          <div className="mt-8">
            <AutomationCalculator
              initialRuns={10000}
              initialSteps={6}
              initialBilling="annual"
            />
          </div>
        </div>
      </section>

      {/* Suite of 3 Calculators */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              Interactive Toolkit
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
              Every calculator you need before upgrading
            </h2>
          </div>
        </div>

        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <Link
            href="/calculators/automation-cost"
            className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
          >
            <div>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-slate-950 text-white">
                <Calculator className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-base font-bold text-slate-950">
                Zapier vs Make vs n8n
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Compare per-task, per-credit, per-execution, and Hostinger KVM self-hosted
                VPS costs with maintenance TCO.
              </p>
            </div>
            <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-950 group-hover:text-emerald-700">
              Open calculator <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>

          <Link
            href="/calculators/llm-api-cost"
            className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
          >
            <div>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
                <Cpu className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-base font-bold text-slate-950">
                LLM API Cost Calculator
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Compare 13 models across OpenAI, Claude, Gemini & DeepSeek with prompt
                caching & 50% Batch API math.
              </p>
            </div>
            <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-950 group-hover:text-emerald-700">
              Compare LLM tokens <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>

          <Link
            href="/calculators/ai-voice-video"
            className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
          >
            <div>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white">
                <Mic className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-base font-bold text-slate-950">
                ElevenLabs vs Fliki
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Model character & video credits for YouTube, Shorts, podcasts, and courses
                with a realistic 35% retake buffer.
              </p>
            </div>
            <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-950 group-hover:text-emerald-700">
              Calculate media budget <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>

          <Link
            href="/calculators/automation-roi"
            className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
          >
            <div>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
                <TrendingUp className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-base font-bold text-slate-950">
                Automation ROI Estimator
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Calculate hours reclaimed per year, net annual profit, and exact payback
                period in days for any workflow.
              </p>
            </div>
            <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-950 group-hover:text-emerald-700">
              Estimate payback <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        </div>
      </section>

      {/* High-Intent Programmatic SEO Comparison Hub */}
      <section className="border-y border-slate-200/80 bg-white py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Deep-Dive Pricing Benchmarks
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                Popular SaaS Cost Breakdowns (2026)
              </h2>
            </div>
            <Link
              href="/compare"
              className="inline-flex items-center gap-1 text-sm font-semibold text-slate-900 hover:text-emerald-700"
            >
              View all {COMPARISON_GUIDES.length} comparisons{" "}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {COMPARISON_GUIDES.slice(0, 8).map((guide) => (
              <Link
                key={guide.slug}
                href={`/compare/${guide.slug}`}
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/50 p-4 transition-all hover:border-slate-300 hover:bg-white hover:shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-white px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-slate-600 ring-1 ring-slate-200">
                      {guide.category}
                    </span>
                    <span className="text-[11px] font-medium text-emerald-700">
                      {guide.badge}
                    </span>
                  </div>
                  <h3 className="mt-3 text-sm font-bold leading-snug text-slate-950 group-hover:text-blue-700">
                    {guide.title}
                  </h3>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-slate-600 group-hover:text-slate-950">
                  Interactive breakdown <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Builders Trust KairoTools */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="rounded-2xl border border-slate-200 bg-slate-950 p-7 text-white sm:p-10">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="md:col-span-1">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                <ShieldCheck className="h-3.5 w-3.5" />
                Independent Methodology
              </span>
              <h2 className="mt-3 text-2xl font-bold tracking-tight">
                Built for operators, not hype.
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Most software comparison sites rank whoever pays the highest affiliate
                bounty. We model real unit economics and let the math decide.
              </p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 md:col-span-2">
              <div className="rounded-xl bg-white/5 p-4 ring-1 ring-white/10">
                <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                <h3 className="mt-2.5 text-sm font-bold">Billing-Unit Accurate</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  Accounts for free triggers on Zapier, per-module credits on Make, and
                  flat per-run executions on n8n.
                </p>
              </div>
              <div className="rounded-xl bg-white/5 p-4 ring-1 ring-white/10">
                <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                <h3 className="mt-2.5 text-sm font-bold">Hidden-Cost Honest</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  Includes VPS maintenance hours for self-hosting and voice retake
                  multipliers for AI audio creators.
                </p>
              </div>
              <div className="rounded-xl bg-white/5 p-4 ring-1 ring-white/10">
                <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                <h3 className="mt-2.5 text-sm font-bold">Zero Paywalls or Popups</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  Every calculation runs locally in your browser with zero account
                  registration or email gating.
                </p>
              </div>
              <div className="rounded-xl bg-white/5 p-4 ring-1 ring-white/10">
                <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                <h3 className="mt-2.5 text-sm font-bold">Verified {SITE_CONFIG.lastPricingAudit}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  All plan tiers are audited directly against official vendor pricing
                  schedules.{" "}
                  <Link href="/about" className="underline hover:text-white">
                    Read methodology →
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
