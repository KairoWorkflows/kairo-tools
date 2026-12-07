"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Check, Copy, Cpu, Sparkles, Zap } from "lucide-react";
import { AFFILIATES } from "@/config/affiliates";
import { calculateLlmApiCosts, type LlmTier } from "@/lib/pricing";

interface LlmApiCalculatorProps {
  initialRequests?: number;
  initialInputTokens?: number;
  initialOutputTokens?: number;
  initialCacheHitPct?: number;
  initialUseBatch?: boolean;
  initialTier?: "All" | LlmTier;
}

const PRESETS = [
  {
    label: "RAG Support Bot",
    desc: "50K reqs • 4K in / 400 out",
    requests: 50000,
    input: 4000,
    output: 400,
    cache: 60,
  },
  {
    label: "AI Coding / Research Agent",
    desc: "15K reqs • 12K in / 1.5K out",
    requests: 15000,
    input: 12000,
    output: 1500,
    cache: 70,
  },
  {
    label: "SEO / Content Pipeline",
    desc: "5K reqs • 2.5K in / 2K out",
    requests: 5000,
    input: 2500,
    output: 2000,
    cache: 20,
  },
  {
    label: "High-Volume Triage",
    desc: "500K reqs • 800 in / 100 out",
    requests: 500000,
    input: 800,
    output: 100,
    cache: 40,
  },
];

const PROVIDER_BADGE: Record<string, string> = {
  OpenAI: "bg-slate-900 text-white",
  Anthropic: "bg-amber-100 text-amber-900",
  Google: "bg-blue-100 text-blue-900",
  DeepSeek: "bg-emerald-100 text-emerald-900",
};

export function LlmApiCalculator({
  initialRequests = 50000,
  initialInputTokens = 4000,
  initialOutputTokens = 400,
  initialCacheHitPct = 50,
  initialUseBatch = false,
  initialTier = "All",
}: LlmApiCalculatorProps) {
  const [requestsPerMonth, setRequestsPerMonth] = useState(initialRequests);
  const [avgInputTokens, setAvgInputTokens] = useState(initialInputTokens);
  const [avgOutputTokens, setAvgOutputTokens] = useState(initialOutputTokens);
  const [cacheHitPct, setCacheHitPct] = useState(initialCacheHitPct);
  const [useBatchApi, setUseBatchApi] = useState(initialUseBatch);
  const [tierFilter, setTierFilter] = useState<"All" | LlmTier>(initialTier);
  const [copied, setCopied] = useState(false);

  const output = useMemo(
    () =>
      calculateLlmApiCosts({
        requestsPerMonth,
        avgInputTokens,
        avgOutputTokens,
        cacheHitPct,
        useBatchApi,
        tierFilter,
      }),
    [
      requestsPerMonth,
      avgInputTokens,
      avgOutputTokens,
      cacheHitPct,
      useBatchApi,
      tierFilter,
    ]
  );

  const maxCost = Math.max(output.mostExpensive?.monthlyTotal ?? 1, 0.01);

  const handleCopy = async () => {
    const top5 = output.results
      .slice(0, 5)
      .map(
        (r) =>
          `- ${r.model.name} (${r.model.provider}): $${r.monthlyTotal.toLocaleString()}/mo ($${r.annualTotal.toLocaleString()}/yr)`
      );
    const text = [
      `LLM API Cost Estimate (${requestsPerMonth.toLocaleString()} reqs/mo, ${avgInputTokens.toLocaleString()} in / ${avgOutputTokens.toLocaleString()} out, ${cacheHitPct}% cache${useBatchApi ? ", Batch API" : ""}):`,
      ...top5,
      `Calculated via KairoTools`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="space-y-6">
      {/* Control Panel */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 lg:flex-row lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              AI Workload Presets
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {PRESETS.map((p) => {
                const active =
                  requestsPerMonth === p.requests &&
                  avgInputTokens === p.input &&
                  avgOutputTokens === p.output;
                return (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => {
                      setRequestsPerMonth(p.requests);
                      setAvgInputTokens(p.input);
                      setAvgOutputTokens(p.output);
                      setCacheHitPct(p.cache);
                    }}
                    className={`rounded-lg border px-3 py-1.5 text-xs transition-all ${
                      active
                        ? "border-slate-950 bg-slate-950 text-white"
                        : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    <span className="font-semibold">{p.label}</span>
                    <span
                      className={`ml-1.5 hidden sm:inline ${
                        active ? "text-slate-300" : "text-slate-400"
                      }`}
                    >
                      ({p.desc})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tier Filter */}
          <div className="flex items-center gap-1 self-start rounded-xl border border-slate-200 bg-slate-50 p-1 lg:self-center">
            {(["All", "Flagship", "Production", "Economy"] as const).map((tier) => (
              <button
                key={tier}
                type="button"
                onClick={() => setTierFilter(tier)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                  tierFilter === tier
                    ? "bg-white text-slate-950 shadow-xs"
                    : "text-slate-600 hover:text-slate-950"
                }`}
              >
                {tier}
              </button>
            ))}
          </div>
        </div>

        {/* Sliders */}
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-baseline justify-between">
              <label htmlFor="llm-reqs" className="text-sm font-semibold text-slate-900">
                API Requests / Month
              </label>
              <span className="font-mono text-sm font-bold text-slate-950 tabular-nums">
                {requestsPerMonth.toLocaleString()}
              </span>
            </div>
            <input
              id="llm-reqs"
              type="range"
              min={1000}
              max={500000}
              step={1000}
              value={requestsPerMonth}
              onChange={(e) => setRequestsPerMonth(Number(e.target.value))}
              className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-slate-950"
            />
            <div className="mt-1 flex justify-between text-[11px] text-slate-400">
              <span>1K</span>
              <span>100K</span>
              <span>500K</span>
            </div>
          </div>

          <div>
            <div className="flex items-baseline justify-between">
              <label htmlFor="llm-in" className="text-sm font-semibold text-slate-900">
                Avg. Input Tokens
              </label>
              <span className="font-mono text-sm font-bold text-slate-950 tabular-nums">
                {avgInputTokens.toLocaleString()}
              </span>
            </div>
            <input
              id="llm-in"
              type="range"
              min={200}
              max={30000}
              step={200}
              value={avgInputTokens}
              onChange={(e) => setAvgInputTokens(Number(e.target.value))}
              className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-slate-950"
            />
            <div className="mt-1 flex justify-between text-[11px] text-slate-400">
              <span>200</span>
              <span>8K</span>
              <span>30K</span>
            </div>
          </div>

          <div>
            <div className="flex items-baseline justify-between">
              <label htmlFor="llm-out" className="text-sm font-semibold text-slate-900">
                Avg. Output Tokens
              </label>
              <span className="font-mono text-sm font-bold text-slate-950 tabular-nums">
                {avgOutputTokens.toLocaleString()}
              </span>
            </div>
            <input
              id="llm-out"
              type="range"
              min={50}
              max={6000}
              step={50}
              value={avgOutputTokens}
              onChange={(e) => setAvgOutputTokens(Number(e.target.value))}
              className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-slate-950"
            />
            <div className="mt-1 flex justify-between text-[11px] text-slate-400">
              <span>50</span>
              <span>1.5K</span>
              <span>6K</span>
            </div>
          </div>

          <div>
            <div className="flex items-baseline justify-between">
              <label htmlFor="llm-cache" className="text-sm font-semibold text-slate-900">
                Prompt Cache Hit Rate
              </label>
              <span className="font-mono text-sm font-bold text-emerald-700 tabular-nums">
                {cacheHitPct}%
              </span>
            </div>
            <input
              id="llm-cache"
              type="range"
              min={0}
              max={90}
              step={5}
              value={cacheHitPct}
              onChange={(e) => setCacheHitPct(Number(e.target.value))}
              className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-slate-950"
            />
            <div className="mt-1 flex justify-between text-[11px] text-slate-400">
              <span>0% (Cold)</span>
              <span>50%</span>
              <span>90% (Cached)</span>
            </div>
          </div>
        </div>

        {/* Batch API Toggle + Token Volume Strip */}
        <div className="mt-6 flex flex-col justify-between gap-4 rounded-xl bg-slate-50 p-4 sm:flex-row sm:items-center">
          <label className="flex cursor-pointer items-center gap-3">
            <input
              type="checkbox"
              checked={useBatchApi}
              onChange={(e) => setUseBatchApi(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 accent-slate-950"
            />
            <div>
              <span className="flex items-center gap-1.5 text-sm font-semibold text-slate-900">
                <Zap className="h-3.5 w-3.5 text-amber-600" />
                Use Async Batch API (50% Off)
              </span>
              <p className="text-xs text-slate-500">
                Applies 50% discount on OpenAI, Anthropic & Google models for non-realtime
                jobs (24h window).
              </p>
            </div>
          </label>

          <div className="flex items-center gap-5 text-xs">
            <div>
              <span className="text-slate-500">Monthly Input: </span>
              <strong className="font-mono text-slate-950 tabular-nums">
                {output.totalInputTokensMillions.toLocaleString()}M tokens
              </strong>
            </div>
            <div>
              <span className="text-slate-500">Monthly Output: </span>
              <strong className="font-mono text-slate-950 tabular-nums">
                {output.totalOutputTokensMillions.toLocaleString()}M tokens
              </strong>
            </div>
          </div>
        </div>
      </div>

      {/* Winner Banner */}
      {output.cheapest && output.mostExpensive && (
        <div className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-teal-50/40 p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800">
                <Sparkles className="h-3.5 w-3.5" />
                Lowest API Spend ({tierFilter} Tier)
              </span>
              <h2 className="text-xl font-bold text-slate-950 sm:text-2xl">
                {output.cheapest.model.name}{" "}
                <span className="font-mono text-emerald-700 tabular-nums">
                  ${output.cheapest.monthlyTotal.toLocaleString()}/mo
                </span>
              </h2>
              <p className="text-sm text-slate-600">
                Up to{" "}
                <strong className="font-mono font-bold text-emerald-700 tabular-nums">
                  $
                  {Math.round(
                    output.mostExpensive.annualTotal - output.cheapest.annualTotal
                  ).toLocaleString()}
                  /year
                </strong>{" "}
                cheaper than {output.mostExpensive.model.name} ($
                {output.mostExpensive.monthlyTotal.toLocaleString()}/mo) for this exact
                token profile.
              </p>
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 self-start rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 shadow-xs hover:bg-slate-50 md:self-center"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  Copied Top 5
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy Top 5 Breakdown
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Ranked Cost Comparison Table + Bars */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="flex items-center gap-2 text-sm font-bold text-slate-950">
            <Cpu className="h-4 w-4 text-slate-500" />
            Ranked Monthly API Cost (2026 Verified Rates)
          </h3>
          <span className="text-xs text-slate-500">
            Showing {output.results.length} models
          </span>
        </div>

        <div className="space-y-3">
          {output.results.map((item, idx) => {
            const pct = Math.max(3, Math.round((item.monthlyTotal / maxCost) * 100));
            return (
              <div
                key={item.model.id}
                className={`rounded-xl border p-3.5 transition-colors ${
                  idx === 0
                    ? "border-emerald-200 bg-emerald-50/30"
                    : "border-slate-100 bg-slate-50/40"
                }`}
              >
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-slate-400">
                      #{idx + 1}
                    </span>
                    <span className="text-sm font-bold text-slate-950">
                      {item.model.name}
                    </span>
                    <span
                      className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${
                        PROVIDER_BADGE[item.model.provider]
                      }`}
                    >
                      {item.model.provider}
                    </span>
                    <span className="rounded-md bg-white px-2 py-0.5 text-[10px] font-semibold text-slate-600 ring-1 ring-slate-200">
                      {item.model.tier}
                    </span>
                    <span className="hidden text-xs text-slate-500 lg:inline">
                      — {item.model.bestFor}
                    </span>
                  </div>

                  <div className="flex items-baseline gap-3 font-mono tabular-nums">
                    <span className="text-xs text-slate-500">
                      ${item.costPer1kRequests}/1K reqs
                    </span>
                    <span className="text-base font-extrabold text-slate-950">
                      ${item.monthlyTotal.toLocaleString()}
                      <span className="text-xs font-normal text-slate-400">/mo</span>
                    </span>
                  </div>
                </div>

                <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-200/70">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      idx === 0
                        ? "bg-emerald-600"
                        : item.model.tier === "Flagship"
                        ? "bg-slate-800"
                        : "bg-blue-600/80"
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>

                <div className="mt-2 flex flex-wrap justify-between gap-2 text-[11px] text-slate-500 tabular-nums">
                  <span>
                    Rates: ${item.model.inputPer1M}/1M in • ${item.model.cachedInputPer1M}
                    /1M cached • ${item.model.outputPer1M}/1M out
                  </span>
                  <span>
                    Input ${item.monthlyInputCost.toLocaleString()} + Output $
                    {item.monthlyOutputCost.toLocaleString()}
                    {item.savingsFromCaching > 0 && (
                      <strong className="ml-2 text-emerald-700">
                        (Saved ${item.savingsFromCaching.toLocaleString()}/mo via caching)
                      </strong>
                    )}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Monetization Bridge: Zero-Markup Orchestration Stack */}
      <div className="rounded-2xl border border-slate-900 bg-slate-950 p-6 text-white">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              Don&apos;t Pay Double on Orchestration
            </span>
            <h3 className="mt-1 text-lg font-bold">
              Run these LLM API calls without Zapier&apos;s per-step tax
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
              Calling OpenAI, Claude, or Gemini inside Zapier adds $200-$500/mo in task
              fees on top of your API bill. Self-host n8n on Hostinger KVM ($8.79/mo) or
              use Make.com so 100% of your budget goes to tokens.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <a
              href={AFFILIATES.hostinger.url}
              target="_blank"
              rel="sponsored noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-bold text-slate-950 hover:bg-emerald-400"
            >
              Deploy n8n on Hostinger VPS
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={AFFILIATES.make.url}
              target="_blank"
              rel="sponsored noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white hover:bg-white/20"
            >
              {AFFILIATES.make.ctaLabel}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
