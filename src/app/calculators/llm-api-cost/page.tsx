import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AffiliateDisclosureBar } from "@/components/AffiliateDisclosureBar";
import { LlmApiCalculator } from "@/components/LlmApiCalculator";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "LLM API Cost Calculator (2026): OpenAI vs Claude vs Gemini vs DeepSeek",
  description:
    "Compare exact 2026 per-million token API pricing for OpenAI GPT-6.2, Claude 5.5/Fable, Google Gemini 4, and DeepSeek V4—including prompt caching and 50% Batch API discounts.",
};

const FAQS = [
  {
    q: "How much does Prompt Caching actually reduce LLM API bills?",
    a: "On system-prompt-heavy workflows like RAG support bots or coding agents, prompt caching cuts repeated input token costs by 90% to 97.5% across OpenAI, Anthropic Claude, and Google Gemini.",
  },
  {
    q: "Why do output tokens dominate total API spend?",
    a: "Across almost all frontier models in 2026, output tokens (including internal reasoning/thinking tokens) cost 4x to 5x more than input tokens. Routing simple classification or formatting tasks to Economy models like GPT-6 Luna, Claude Haiku 5.5, or Gemini Flash-Lite slashes monthly bills by 90%+.",
  },
  {
    q: "When should I use the Batch API (50% discount)?",
    a: "Whenever your pipeline does not need real-time sub-second responses—such as nightly lead enrichment, bulk document tagging, SEO summarization, or eval suites—switching to the asynchronous Batch API instantly cuts token spend in half.",
  },
];

export default function LlmApiCostPage() {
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
          <span className="inline-flex rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-800">
            Token Pricing Verified {SITE_CONFIG.lastPricingAudit}
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            LLM API Cost Calculator: OpenAI vs Claude vs Gemini vs DeepSeek
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Model your true monthly token bill across 13 flagship, production, and
            economy LLMs—with live controls for prompt caching hit rates and 50% Batch
            API savings.
          </p>
        </div>

        <div className="mt-8">
          <LlmApiCalculator />
        </div>

        <section className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <h2 className="text-lg font-bold text-slate-950">
            Combine Token Savings With Zero-Markup Workflow Hosting
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Need to orchestrate these API calls automatically? Compare Zapier, Make.com,
            n8n Cloud, and self-hosted n8n on Hostinger VPS to make sure middleware fees
            don&apos;t exceed your actual LLM spend.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href="/calculators/automation-cost"
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-950 px-4 py-2.5 text-xs font-semibold text-white hover:bg-slate-800"
            >
              Open Automation Cost Calculator <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/compare/zapier-vs-n8n-ai-agents"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-100"
            >
              Zapier vs n8n for AI Agents <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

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
