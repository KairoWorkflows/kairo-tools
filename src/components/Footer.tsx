import Link from "next/link";
import { Calculator } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { COMPARISON_GUIDES } from "@/data/comparisons";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-950 text-white">
                <Calculator className="h-4 w-4" />
              </span>
              <span className="text-base font-bold tracking-tight text-slate-950">
                {SITE_CONFIG.name}
              </span>
            </Link>
            <p className="mt-3 text-xs leading-relaxed text-slate-500">
              Independent, client-side cost calculators for automation engineers,
              agencies, and AI creators. Pricing audited {SITE_CONFIG.lastPricingAudit}.
            </p>
            <p className="mt-3 text-[11px] leading-relaxed text-slate-400">
              Reader-supported: Some outbound links are affiliate links that earn us a
              commission at zero extra cost to you.{" "}
              <Link href="/disclosure" className="underline hover:text-slate-600">
                Full disclosure
              </Link>
              .
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Calculators
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                <Link
                  href="/calculators/automation-cost"
                  className="hover:text-slate-950"
                >
                  Zapier vs Make vs n8n Calculator
                </Link>
              </li>
              <li>
                <Link
                  href="/calculators/llm-api-cost"
                  className="hover:text-slate-950"
                >
                  LLM API Cost (OpenAI / Claude / Gemini)
                </Link>
              </li>
              <li>
                <Link
                  href="/calculators/ai-voice-video"
                  className="hover:text-slate-950"
                >
                  ElevenLabs vs Fliki Cost Calculator
                </Link>
              </li>
              <li>
                <Link
                  href="/calculators/automation-roi"
                  className="hover:text-slate-950"
                >
                  Workflow Automation ROI Estimator
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Popular Breakdowns
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              {COMPARISON_GUIDES.slice(0, 5).map((guide) => (
                <li key={guide.slug}>
                  <Link
                    href={`/compare/${guide.slug}`}
                    className="hover:text-slate-950"
                  >
                    {guide.title.split(":")[0].replace(" (2026 Breakdown)", "").replace(" (2026 Calculator)", "")}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Trust & Legal
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                <Link href="/about" className="hover:text-slate-950">
                  About & Pricing Methodology
                </Link>
              </li>
              <li>
                <Link href="/disclosure" className="hover:text-slate-950">
                  Affiliate Disclosure (FTC)
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-slate-950">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.twitterUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-slate-950"
                >
                  X ({SITE_CONFIG.twitterHandle})
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-100 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.name} ({SITE_CONFIG.brandParent}).
            All software trademarks belong to their respective owners.
          </p>
          <p>100% Client-Side • Zero Tracking Cookies • No Login Required</p>
        </div>
      </div>
    </footer>
  );
}
