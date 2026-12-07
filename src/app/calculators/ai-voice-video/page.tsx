import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AffiliateDisclosureBar } from "@/components/AffiliateDisclosureBar";
import { VoiceVideoCalculator } from "@/components/VoiceVideoCalculator";
import { COMPARISON_GUIDES } from "@/data/comparisons";

export const metadata: Metadata = {
  title: "ElevenLabs vs Fliki Cost Calculator (2026 YouTube & Creator Pricing)",
  description:
    "Calculate exact monthly AI voice & video costs across ElevenLabs, Fliki, and freelance benchmarks—including realistic voice regeneration retakes.",
};

const FAQS = [
  {
    q: "Why should I include a 30%-40% retake buffer in my ElevenLabs budget?",
    a: "In real YouTube and audiobook production, creators regularly regenerate 30% to 40% of lines to fix emphasis, pronunciation, or pacing. Budgeting only for finished minutes almost always leads to mid-month credit exhaustion.",
  },
  {
    q: "When is Fliki better value than ElevenLabs?",
    a: "Fliki shines when you want an all-in-one script-to-video pipeline (voice + auto-matched stock B-roll + subtitles + AI scenes). ElevenLabs is audio-only, so it wins when you want industry-best voice realism and already edit in CapCut, Premiere, or automated FFmpeg pipelines.",
  },
  {
    q: "Can I monetize YouTube channels on free tiers?",
    a: "No. Both ElevenLabs Free and Fliki Free exclude commercial monetization rights (and Fliki Free adds watermarks). Always upgrade to at least ElevenLabs Starter ($6/mo) or Fliki Standard ($28/mo) before monetizing.",
  },
];

export default function AiVoiceVideoPage() {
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

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="max-w-2xl">
          <h1 className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
            AI Voice &amp; Video Cost Calculator (ElevenLabs vs Fliki)
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600">
            Estimate character credits, video minutes, and monthly tier pricing for
            YouTube, Shorts, podcasts, and courses—including realistic retake buffers.
          </p>
        </div>

        <div className="mt-6">
          <VoiceVideoCalculator />
        </div>

        <section className="mt-12">
          <h2 className="text-xl font-bold text-slate-950">
            Related Creator Pricing Guides
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {COMPARISON_GUIDES.filter((g) => g.calculatorType === "voice-video").map(
              (guide) => (
                <Link
                  key={guide.slug}
                  href={`/compare/${guide.slug}`}
                  className="group rounded-xl border border-slate-200 bg-white p-5 transition-all hover:border-slate-300 hover:shadow-sm"
                >
                  <span className="text-[11px] font-semibold text-emerald-700">
                    {guide.badge}
                  </span>
                  <h3 className="mt-1 text-base font-bold text-slate-950 group-hover:text-blue-700">
                    {guide.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-600">{guide.heroSummary}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-slate-800">
                    Open comparison <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              )
            )}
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
