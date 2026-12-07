import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { AffiliateDisclosureBar } from "@/components/AffiliateDisclosureBar";
import { AutomationCalculator } from "@/components/AutomationCalculator";
import { LlmApiCalculator } from "@/components/LlmApiCalculator";
import { VoiceVideoCalculator } from "@/components/VoiceVideoCalculator";
import { AFFILIATES } from "@/config/affiliates";
import { COMPARISON_GUIDES, getComparisonBySlug } from "@/data/comparisons";
import { SITE_CONFIG } from "@/config/site";

export function generateStaticParams() {
  return COMPARISON_GUIDES.map((guide) => ({
    slug: guide.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getComparisonBySlug(slug);
  if (!guide) return {};
  return {
    title: guide.metaTitle,
    description: guide.metaDescription,
    openGraph: {
      title: guide.metaTitle,
      description: guide.metaDescription,
      type: "article",
    },
  };
}

export default async function ComparisonDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getComparisonBySlug(slug);
  if (!guide) {
    notFound();
  }

  const primaryPartner = AFFILIATES[guide.primaryAffiliate];
  const secondaryPartner = AFFILIATES[guide.secondaryAffiliate];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: guide.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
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

      <article className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <Link
          href="/compare"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-950"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All Pricing Comparisons
        </Link>

        {/* Header */}
        <header className="mt-4 max-w-3xl">
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-slate-700">
              {guide.category}
            </span>
            <span className="text-xs font-semibold text-emerald-700">
              Verified {SITE_CONFIG.lastPricingAudit}
            </span>
          </div>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            {guide.title}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            {guide.heroSummary}
          </p>
        </header>

        {/* Pre-Configured Interactive Calculator */}
        <section className="mt-8">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">
              Pre-Configured Interactive Calculator (Adjust to Your Exact Numbers)
            </h2>
          </div>
          {guide.calculatorType === "automation" && guide.automationPreset && (
            <AutomationCalculator
              initialRuns={guide.automationPreset.runsPerMonth}
              initialSteps={guide.automationPreset.stepsPerRun}
              initialBilling={guide.automationPreset.billing}
              initialIncludeMaintenance={guide.automationPreset.includeVpsMaintenance}
            />
          )}
          {guide.calculatorType === "voice-video" && guide.voicePreset && (
            <VoiceVideoCalculator
              initialVideos={guide.voicePreset.videosPerMonth}
              initialMinutes={guide.voicePreset.avgMinutesPerVideo}
              initialFormat={guide.voicePreset.format}
              initialBilling={guide.voicePreset.billing}
              initialRetake={guide.voicePreset.retakeMultiplier}
            />
          )}
          {guide.calculatorType === "llm-api" && guide.llmPreset && (
            <LlmApiCalculator
              initialRequests={guide.llmPreset.requestsPerMonth}
              initialInputTokens={guide.llmPreset.avgInputTokens}
              initialOutputTokens={guide.llmPreset.avgOutputTokens}
              initialCacheHitPct={guide.llmPreset.cacheHitPct}
              initialUseBatch={guide.llmPreset.useBatchApi}
              initialTier={guide.llmPreset.tierFilter}
            />
          )}
        </section>

        {/* Key Takeaways */}
        <section className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <h2 className="text-xl font-bold text-slate-950">Key Numbers to Know</h2>
          <ul className="mt-4 space-y-3">
            {guide.keyTakeaways.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Comparison Table */}
        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <h2 className="text-xl font-bold text-slate-950">
            Side-by-Side Breakdown: {guide.optionALabel} vs {guide.optionBLabel}
          </h2>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[540px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">
                  <th className="py-3 pr-4">Criterion</th>
                  <th className="py-3 pr-4">{guide.optionALabel}</th>
                  <th className="py-3">{guide.optionBLabel}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {guide.comparisonRows.map((row) => (
                  <tr key={row.criterion}>
                    <td className="py-3.5 pr-4 font-semibold text-slate-950">
                      {row.criterion}
                    </td>
                    <td className="py-3.5 pr-4">{row.optionA}</td>
                    <td className="py-3.5 font-medium text-emerald-900">
                      {row.optionB}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Verdict & Affiliate CTAs */}
        <section className="mt-8 rounded-xl border border-zinc-950 bg-white p-6 sm:p-7">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
            Bottom-Line Verdict
          </span>
          <h2 className="mt-1.5 text-xl font-bold tracking-tight text-zinc-950">
            {guide.verdictTitle}
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-zinc-600">
            {guide.verdictBody}
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <a
              href={primaryPartner.url}
              target="_blank"
              rel="sponsored noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md bg-zinc-950 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-zinc-800"
            >
              {primaryPartner.ctaLabel}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={secondaryPartner.url}
              target="_blank"
              rel="sponsored noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-zinc-300 bg-white px-4 py-2.5 text-xs font-semibold text-zinc-800 transition-colors hover:bg-zinc-50"
            >
              {secondaryPartner.ctaLabel}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </section>

        {/* FAQs */}
        {guide.faqs.length > 0 && (
          <section className="mt-10 space-y-4">
            <h2 className="text-xl font-bold text-slate-950">
              Frequently Asked Questions
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              {guide.faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-xl border border-slate-200 bg-white p-5"
                >
                  <h3 className="text-sm font-bold text-slate-950">
                    {faq.question}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}
      </article>
    </>
  );
}
