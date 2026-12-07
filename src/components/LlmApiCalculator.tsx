"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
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
    label: "RAG Support",
    meta: "50K · 4K/400",
    requests: 50000,
    input: 4000,
    output: 400,
    cache: 60,
  },
  {
    label: "Coding Agent",
    meta: "15K · 12K/1.5K",
    requests: 15000,
    input: 12000,
    output: 1500,
    cache: 70,
  },
  {
    label: "Content Ops",
    meta: "5K · 2.5K/2K",
    requests: 5000,
    input: 2500,
    output: 2000,
    cache: 20,
  },
  {
    label: "Bulk Triage",
    meta: "500K · 800/100",
    requests: 500000,
    input: 800,
    output: 100,
    cache: 40,
  },
];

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
      `LLM API Cost Estimate (${requestsPerMonth.toLocaleString()} reqs/mo, ${avgInputTokens.toLocaleString()} in / ${avgOutputTokens.toLocaleString()} out, ${cacheHitPct}% cache${useBatchApi ? ", Batch 50% off" : ""}):`,
      ...top5,
      `Source: https://kairo-tools-one.vercel.app/calculators/llm-api-cost`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-5 lg:grid-cols-12 lg:items-start">
        {/* LEFT: Token Parameters */}
        <div className="rounded-xl border border-zinc-200 bg-white p-5 lg:sticky lg:top-20 lg:col-span-5">
          <div className="flex items-center justify-between border-b border-zinc-100 pb-3.5">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
              Token Profile
            </span>
            <div className="inline-flex rounded-md border border-zinc-200 bg-zinc-50 p-0.5 text-[11px] font-medium">
              {(["All", "Flagship", "Production", "Economy"] as const).map((tier) => (
                <button
                  key={tier}
                  type="button"
                  onClick={() => setTierFilter(tier)}
                  className={`rounded px-2 py-1 transition-colors ${
                    tierFilter === tier
                      ? "bg-white text-zinc-950 shadow-2xs"
                      : "text-zinc-500 hover:text-zinc-900"
                  }`}
                >
                  {tier === "Production" ? "Mid" : tier}
                </button>
              ))}
            </div>
          </div>

          {/* 4 Uniform Presets */}
          <div className="mt-4 grid grid-cols-2 gap-1.5">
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
                  className={`flex flex-col rounded-md border px-2.5 py-1.5 text-left transition-colors ${
                    active
                      ? "border-zinc-950 bg-zinc-950 text-white"
                      : "border-zinc-200 bg-zinc-50/70 text-zinc-700 hover:border-zinc-300"
                  }`}
                >
                  <span className="text-xs font-medium">{p.label}</span>
                  <span
                    className={`font-mono text-[10px] tabular-nums ${
                      active ? "text-zinc-300" : "text-zinc-400"
                    }`}
                  >
                    {p.meta}
                  </span>
                </button>
              );
            })}
          </div>

          {/* 4 Sliders */}
          <div className="mt-5 space-y-4">
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <label htmlFor="llm-reqs" className="font-medium text-zinc-700">
                  API requests / month
                </label>
                <span className="font-mono font-semibold text-zinc-950 tabular-nums">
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
                className="w-full"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <label htmlFor="llm-in" className="font-medium text-zinc-700">
                  Avg. input tokens / req
                </label>
                <span className="font-mono font-semibold text-zinc-950 tabular-nums">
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
                className="w-full"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <label htmlFor="llm-out" className="font-medium text-zinc-700">
                  Avg. output tokens / req
                </label>
                <span className="font-mono font-semibold text-zinc-950 tabular-nums">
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
                className="w-full"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <label htmlFor="llm-cache" className="font-medium text-zinc-700">
                  Prompt cache hit rate
                </label>
                <span className="font-mono font-semibold text-emerald-700 tabular-nums">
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
                className="w-full"
              />
            </div>
          </div>

          {/* Batch Toggle + Volume Footer */}
          <div className="mt-5 space-y-3 border-t border-zinc-100 pt-4">
            <label className="flex cursor-pointer items-start gap-2.5">
              <input
                type="checkbox"
                checked={useBatchApi}
                onChange={(e) => setUseBatchApi(e.target.checked)}
                className="mt-0.5 h-3.5 w-3.5 rounded border-zinc-300 accent-zinc-950"
              />
              <div>
                <span className="text-xs font-medium text-zinc-900">
                  Async Batch API (50% discount)
                </span>
                <p className="text-[11px] text-zinc-500">
                  Applies to OpenAI, Anthropic &amp; Google non-realtime jobs.
                </p>
              </div>
            </label>

            <div className="grid grid-cols-2 gap-2 rounded-lg bg-zinc-50 p-2.5 font-mono text-[11px] tabular-nums">
              <div>
                <span className="block text-zinc-400">INPUT VOL</span>
                <strong className="text-zinc-900">
                  {output.totalInputTokensMillions.toLocaleString()}M /mo
                </strong>
              </div>
              <div>
                <span className="block text-zinc-400">OUTPUT VOL</span>
                <strong className="text-zinc-900">
                  {output.totalOutputTokensMillions.toLocaleString()}M /mo
                </strong>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: Ranked Model Ledger */}
        <div className="rounded-xl border border-zinc-200 bg-white p-5 lg:col-span-7">
          {output.cheapest && output.mostExpensive && (
            <div className="flex flex-col justify-between gap-3 border-b border-zinc-100 pb-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
                  Lowest Spend ({tierFilter} · {output.results.length} models)
                </p>
                <div className="mt-1 flex items-baseline gap-2.5">
                  <h2 className="text-xl font-bold tracking-tight text-zinc-950">
                    {output.cheapest.model.name}
                  </h2>
                  <span className="font-mono text-xl font-bold text-emerald-700 tabular-nums">
                    ${output.cheapest.monthlyTotal.toLocaleString()}/mo
                  </span>
                </div>
                <p className="mt-1 text-xs text-zinc-500">
                  $
                  {Math.round(
                    output.mostExpensive.annualTotal - output.cheapest.annualTotal
                  ).toLocaleString()}
                  /yr less than {output.mostExpensive.model.name} ($
                  {output.mostExpensive.monthlyTotal.toLocaleString()}/mo)
                </p>
              </div>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 self-start rounded-md border border-zinc-200 bg-white px-2.5 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-50 sm:self-auto"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-zinc-400" />
                    Copy Top 5
                  </>
                )}
              </button>
            </div>
          )}

          <div className="mt-4 divide-y divide-zinc-100">
            {output.results.map((item, idx) => {
              const pct = Math.max(
                2,
                Math.round((item.monthlyTotal / maxCost) * 100)
              );
              return (
                <div key={item.model.id} className="py-3 first:pt-0 last:pb-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="w-5 font-mono text-[11px] text-zinc-400">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="text-sm font-semibold text-zinc-950">
                        {item.model.name}
                      </span>
                      <span className="rounded border border-zinc-200 bg-zinc-50 px-1.5 py-0.5 font-mono text-[10px] text-zinc-600">
                        {item.model.provider}
                      </span>
                      <span className="hidden font-mono text-[10px] text-zinc-400 sm:inline">
                        {item.model.tier}
                      </span>
                    </div>

                    <div className="flex items-baseline gap-2.5 font-mono tabular-nums">
                      <span className="text-[11px] text-zinc-400">
                        ${item.costPer1kRequests}/1K
                      </span>
                      <span
                        className={`text-sm font-bold ${
                          idx === 0 ? "text-emerald-700" : "text-zinc-950"
                        }`}
                      >
                        ${item.monthlyTotal.toLocaleString()}
                        <span className="text-[11px] font-normal text-zinc-400">
                          /mo
                        </span>
                      </span>
                    </div>
                  </div>

                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-zinc-100">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        idx === 0 ? "bg-emerald-600" : "bg-zinc-800"
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>

                  <div className="mt-1.5 flex flex-wrap justify-between gap-2 font-mono text-[10px] text-zinc-400 tabular-nums">
                    <span>
                      ${item.model.inputPer1M} in · ${item.model.cachedInputPer1M}{" "}
                      cache · ${item.model.outputPer1M} out
                    </span>
                    <span>
                      in ${item.monthlyInputCost.toLocaleString()} + out $
                      {item.monthlyOutputCost.toLocaleString()}
                      {item.savingsFromCaching > 0 && (
                        <span className="ml-1.5 text-emerald-700">
                          (-${item.savingsFromCaching.toLocaleString()} cache)
                        </span>
                      )}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Clean Orchestration Bridge */}
      <div className="flex flex-col justify-between gap-4 rounded-xl border border-zinc-200 bg-white p-5 sm:flex-row sm:items-center">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
            Orchestration Cost Note
          </p>
          <p className="mt-1 text-sm font-semibold text-zinc-950">
            Avoid paying Zapier&apos;s per-task markup on top of your LLM API bill.
          </p>
          <p className="mt-0.5 text-xs text-zinc-500">
            Run multi-step LLM pipelines on Hostinger KVM ($8.79/mo) with n8n or
            Make.com so your budget goes into tokens, not middleware.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          <a
            href={AFFILIATES.hostinger.url}
            target="_blank"
            rel="sponsored noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-md bg-zinc-950 px-3.5 py-2 text-xs font-semibold text-white hover:bg-zinc-800"
          >
            {AFFILIATES.hostinger.ctaLabel}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <a
            href={AFFILIATES.make.url}
            target="_blank"
            rel="sponsored noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-md border border-zinc-200 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-800 hover:bg-zinc-50"
          >
            {AFFILIATES.make.ctaLabel}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
