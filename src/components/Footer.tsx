import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";
import { COMPARISON_GUIDES } from "@/data/comparisons";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-zinc-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <Link href="/" className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded bg-zinc-950 font-mono text-[11px] font-bold text-white">
                K.
              </span>
              <span className="text-sm font-semibold tracking-tight text-zinc-950">
                {SITE_CONFIG.name}
              </span>
            </Link>
            <p className="mt-3 text-xs leading-relaxed text-zinc-500">
              Client-side SaaS &amp; LLM unit-economics calculators. Pricing tiers
              audited {SITE_CONFIG.lastPricingAudit}.
            </p>
            <p className="mt-3 text-[11px] leading-relaxed text-zinc-400">
              Independent math. Some outbound links earn an affiliate commission at no
              cost to you.{" "}
              <Link href="/disclosure" className="underline hover:text-zinc-700">
                Disclosure
              </Link>
              .
            </p>
          </div>

          <div>
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
              Calculators
            </h3>
            <ul className="mt-3 space-y-2 text-[13px] text-zinc-600">
              <li>
                <Link
                  href="/calculators/automation-cost"
                  className="hover:text-zinc-950"
                >
                  Zapier vs Make vs n8n
                </Link>
              </li>
              <li>
                <Link
                  href="/calculators/llm-api-cost"
                  className="hover:text-zinc-950"
                >
                  LLM API Token Pricing
                </Link>
              </li>
              <li>
                <Link
                  href="/calculators/ai-voice-video"
                  className="hover:text-zinc-950"
                >
                  ElevenLabs vs Fliki
                </Link>
              </li>
              <li>
                <Link
                  href="/calculators/automation-roi"
                  className="hover:text-zinc-950"
                >
                  Automation ROI &amp; Payback
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
              Benchmarks
            </h3>
            <ul className="mt-3 space-y-2 text-[13px] text-zinc-600">
              {COMPARISON_GUIDES.slice(0, 5).map((guide) => (
                <li key={guide.slug}>
                  <Link
                    href={`/compare/${guide.slug}`}
                    className="hover:text-zinc-950"
                  >
                    {guide.title
                      .split(":")[0]
                      .replace(" (2026 Breakdown)", "")
                      .replace(" (2026 Calculator)", "")}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
              Reference
            </h3>
            <ul className="mt-3 space-y-2 text-[13px] text-zinc-600">
              <li>
                <Link href="/about" className="hover:text-zinc-950">
                  Methodology
                </Link>
              </li>
              <li>
                <Link href="/disclosure" className="hover:text-zinc-950">
                  Affiliate Disclosure
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-zinc-950">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <a href="/llms.txt" className="font-mono text-xs hover:text-zinc-950">
                  /llms.txt
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-zinc-100 pt-5 text-[11px] text-zinc-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.name} ({SITE_CONFIG.brandParent}).
            All trademarks belong to their respective owners.
          </p>
          <p className="font-mono">100% client-side · No login · Verified 2026</p>
        </div>
      </div>
    </footer>
  );
}
