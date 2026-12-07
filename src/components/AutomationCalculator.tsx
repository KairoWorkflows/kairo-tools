"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { AFFILIATES } from "@/config/affiliates";
import { calculateAutomationCosts, type BillingCycle } from "@/lib/pricing";

interface AutomationCalculatorProps {
  initialRuns?: number;
  initialSteps?: number;
  initialBilling?: BillingCycle;
  initialIncludeMaintenance?: boolean;
  compact?: boolean;
}

const PRESETS = [
  { label: "Solo Creator", meta: "2K × 4", runs: 2000, steps: 4 },
  { label: "Agency Ops", meta: "10K × 6", runs: 10000, steps: 6 },
  { label: "AI Agents", meta: "5K × 15", runs: 5000, steps: 15 },
  { label: "High Scale", meta: "40K × 8", runs: 40000, steps: 8 },
];

export function AutomationCalculator({
  initialRuns = 10000,
  initialSteps = 6,
  initialBilling = "annual",
  initialIncludeMaintenance = false,
  compact = false,
}: AutomationCalculatorProps) {
  const [runsPerMonth, setRunsPerMonth] = useState(initialRuns);
  const [stepsPerRun, setStepsPerRun] = useState(initialSteps);
  const [billing, setBilling] = useState<BillingCycle>(initialBilling);
  const [includeVpsMaintenance, setIncludeVpsMaintenance] = useState(
    initialIncludeMaintenance
  );
  const [maintenanceHours, setMaintenanceHours] = useState(1.5);
  const [hourlyRate, setHourlyRate] = useState(40);
  const [copied, setCopied] = useState(false);

  const output = useMemo(
    () =>
      calculateAutomationCosts({
        runsPerMonth,
        stepsPerRun,
        billing,
        includeVpsMaintenance,
        maintenanceHoursPerMonth: maintenanceHours,
        hourlyRateUsd: hourlyRate,
      }),
    [
      runsPerMonth,
      stepsPerRun,
      billing,
      includeVpsMaintenance,
      maintenanceHours,
      hourlyRate,
    ]
  );

  const sortedResults = useMemo(
    () => [...output.results].sort((a, b) => a.monthlyCost - b.monthlyCost),
    [output.results]
  );

  const maxMonthlyCost = Math.max(
    ...sortedResults.map((r) => r.monthlyCost),
    1
  );

  const handleCopySummary = async () => {
    const lines = [
      `Automation Cost Comparison (${runsPerMonth.toLocaleString()} runs/mo x ${stepsPerRun} steps, ${billing}):`,
      ...sortedResults.map(
        (r) =>
          `- ${r.name} (${r.planName}): $${r.monthlyCost.toLocaleString()}/mo ($${r.annualCost.toLocaleString()}/yr)`
      ),
      `Lowest cost: ${output.cheapest.name} — saves $${output.annualSavingsVsZapier.toLocaleString()}/yr vs Zapier.`,
      `Source: https://kairo-tools-one.vercel.app`,
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div className="space-y-6">
      {/* Split Workbench: Inputs (Left 5 cols) | Live Output (Right 7 cols) */}
      <div className="grid gap-5 lg:grid-cols-12 lg:items-start">
        {/* LEFT: Parameters */}
        <div className="rounded-xl border border-zinc-200 bg-white p-5 lg:col-span-5">
          <div className="flex items-center justify-between border-b border-zinc-100 pb-3.5">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
              Workload Parameters
            </span>
            <div className="inline-flex rounded-md border border-zinc-200 bg-zinc-50 p-0.5 text-[11px] font-medium">
              <button
                type="button"
                onClick={() => setBilling("annual")}
                className={`rounded px-2.5 py-1 transition-colors ${
                  billing === "annual"
                    ? "bg-white text-zinc-950 shadow-2xs"
                    : "text-zinc-500 hover:text-zinc-900"
                }`}
              >
                Annual
              </button>
              <button
                type="button"
                onClick={() => setBilling("monthly")}
                className={`rounded px-2.5 py-1 transition-colors ${
                  billing === "monthly"
                    ? "bg-white text-zinc-950 shadow-2xs"
                    : "text-zinc-500 hover:text-zinc-900"
                }`}
              >
                Monthly
              </button>
            </div>
          </div>

          {/* Uniform 4-grid presets */}
          <div className="mt-4">
            <p className="text-[11px] font-medium text-zinc-500">Presets</p>
            <div className="mt-1.5 grid grid-cols-2 gap-1.5 sm:grid-cols-4 lg:grid-cols-2">
              {PRESETS.map((preset) => {
                const isActive =
                  runsPerMonth === preset.runs && stepsPerRun === preset.steps;
                return (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => {
                      setRunsPerMonth(preset.runs);
                      setStepsPerRun(preset.steps);
                    }}
                    className={`flex items-center justify-between rounded-md border px-2.5 py-1.5 text-left transition-colors ${
                      isActive
                        ? "border-zinc-950 bg-zinc-950 text-white"
                        : "border-zinc-200 bg-zinc-50/70 text-zinc-700 hover:border-zinc-300 hover:bg-zinc-100/70"
                    }`}
                  >
                    <span className="text-xs font-medium">{preset.label}</span>
                    <span
                      className={`font-mono text-[10px] tabular-nums ${
                        isActive ? "text-zinc-300" : "text-zinc-400"
                      }`}
                    >
                      {preset.meta}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Runs Slider */}
          <div className="mt-5 space-y-2">
            <div className="flex items-center justify-between">
              <label
                htmlFor="runs-slider"
                className="text-xs font-medium text-zinc-700"
              >
                Workflow runs / month
              </label>
              <div className="flex items-center gap-1">
                <input
                  type="number"
                  min={100}
                  max={250000}
                  step={500}
                  value={runsPerMonth}
                  onChange={(e) =>
                    setRunsPerMonth(
                      Math.max(100, Math.min(250000, Number(e.target.value) || 100))
                    )
                  }
                  aria-label="Workflow runs per month"
                  className="w-24 rounded-md border border-zinc-200 bg-zinc-50 px-2 py-1 text-right font-mono text-xs font-semibold text-zinc-950 tabular-nums focus:border-zinc-950 focus:bg-white focus:outline-none"
                />
              </div>
            </div>
            <input
              id="runs-slider"
              type="range"
              min={500}
              max={100000}
              step={500}
              value={Math.min(runsPerMonth, 100000)}
              onChange={(e) => setRunsPerMonth(Number(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between font-mono text-[10px] text-zinc-400 tabular-nums">
              <span>500</span>
              <span>25K</span>
              <span>50K</span>
              <span>100K</span>
            </div>
          </div>

          {/* Steps Slider */}
          <div className="mt-5 space-y-2">
            <div className="flex items-center justify-between">
              <label
                htmlFor="steps-slider"
                className="text-xs font-medium text-zinc-700"
              >
                Steps / modules per run
              </label>
              <span className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 font-mono text-xs font-semibold text-zinc-950 tabular-nums">
                {stepsPerRun} steps
              </span>
            </div>
            <input
              id="steps-slider"
              type="range"
              min={2}
              max={25}
              step={1}
              value={stepsPerRun}
              onChange={(e) => setStepsPerRun(Number(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between font-mono text-[10px] text-zinc-400 tabular-nums">
              <span>2</span>
              <span>8</span>
              <span>15 (AI)</span>
              <span>25</span>
            </div>
          </div>

          {/* Honest Maintenance Toggle */}
          <div className="mt-5 border-t border-zinc-100 pt-4">
            <label className="flex cursor-pointer items-start gap-2.5">
              <input
                type="checkbox"
                checked={includeVpsMaintenance}
                onChange={(e) => setIncludeVpsMaintenance(e.target.checked)}
                className="mt-0.5 h-3.5 w-3.5 rounded border-zinc-300 accent-zinc-950"
              />
              <div className="flex-1">
                <span className="text-xs font-medium text-zinc-900">
                  Include self-hosted VPS maintenance labor
                </span>
                <p className="mt-0.5 text-[11px] leading-snug text-zinc-500">
                  Adds monthly DevOps time to n8n Self-Hosted for fair TCO.
                </p>
              </div>
            </label>

            {includeVpsMaintenance && (
              <div className="mt-3 flex items-center gap-2 pl-6 font-mono text-xs">
                <input
                  type="number"
                  min={0.5}
                  max={10}
                  step={0.5}
                  value={maintenanceHours}
                  onChange={(e) =>
                    setMaintenanceHours(Math.max(0.5, Number(e.target.value) || 1))
                  }
                  aria-label="Maintenance hours per month"
                  className="w-16 rounded border border-zinc-200 bg-zinc-50 px-2 py-1 text-right font-semibold text-zinc-950 tabular-nums"
                />
                <span className="text-zinc-400">hrs/mo × $</span>
                <input
                  type="number"
                  min={10}
                  max={250}
                  step={5}
                  value={hourlyRate}
                  onChange={(e) =>
                    setHourlyRate(Math.max(10, Number(e.target.value) || 40))
                  }
                  aria-label="Hourly labor rate"
                  className="w-16 rounded border border-zinc-200 bg-zinc-50 px-2 py-1 text-right font-semibold text-zinc-950 tabular-nums"
                />
                <span className="text-zinc-400">/hr</span>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT: Live Ranked Results + Bars + Primary Action */}
        <div className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-5 lg:col-span-7">
          <div>
            {/* Top KPI Strip */}
            <div className="flex flex-col justify-between gap-3 border-b border-zinc-100 pb-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
                  Lowest Total Cost ({billing})
                </p>
                <div className="mt-1 flex items-baseline gap-2.5">
                  <h2 className="text-xl font-bold tracking-tight text-zinc-950">
                    {output.cheapest.name}
                  </h2>
                  <span className="font-mono text-xl font-bold text-emerald-700 tabular-nums">
                    ${output.cheapest.monthlyCost.toLocaleString()}/mo
                  </span>
                </div>
                <p className="mt-1 text-xs text-zinc-500">
                  Saves{" "}
                  <strong className="font-mono font-semibold text-zinc-950 tabular-nums">
                    ${output.annualSavingsVsZapier.toLocaleString()}/year
                  </strong>{" "}
                  vs Zapier (${output.zapierCost.annualCost.toLocaleString()}/yr) ·{" "}
                  {output.cheapest.planName}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 bg-white px-2.5 py-2 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-zinc-400" />
                      Copy
                    </>
                  )}
                </button>
                <a
                  href={AFFILIATES[output.cheapest.id].url}
                  target="_blank"
                  rel="sponsored noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-md bg-zinc-950 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800"
                >
                  {AFFILIATES[output.cheapest.id].ctaLabel}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Clean Ranked Cost Ledger */}
            <div className="mt-4 space-y-3.5">
              {sortedResults.map((item, idx) => {
                const pct = Math.max(
                  3,
                  Math.round((item.monthlyCost / maxMonthlyCost) * 100)
                );
                const isWinner = idx === 0;
                const partner = AFFILIATES[item.id];
                return (
                  <div
                    key={item.id}
                    className={`rounded-lg border p-3 transition-colors ${
                      isWinner
                        ? "border-emerald-200 bg-emerald-50/25"
                        : "border-zinc-100 bg-zinc-50/40"
                    }`}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[11px] font-semibold text-zinc-400">
                          0{idx + 1}
                        </span>
                        <span className="text-sm font-semibold text-zinc-950">
                          {item.name}
                        </span>
                        <span className="hidden text-xs text-zinc-500 sm:inline">
                          · {item.planName}
                        </span>
                        {isWinner && (
                          <span className="rounded bg-emerald-100 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-800">
                            LOWEST
                          </span>
                        )}
                      </div>

                      <div className="flex items-baseline gap-2.5 font-mono tabular-nums">
                        <span className="text-sm font-bold text-zinc-950">
                          ${item.monthlyCost.toLocaleString()}
                          <span className="text-[11px] font-normal text-zinc-400">
                            /mo
                          </span>
                        </span>
                        <span className="text-[11px] text-zinc-400">
                          ${item.annualCost.toLocaleString()}/yr
                        </span>
                      </div>
                    </div>

                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-zinc-200/70">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          isWinner
                            ? "bg-emerald-600"
                            : item.id === "zapier"
                            ? "bg-zinc-400"
                            : "bg-zinc-800"
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>

                    <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-zinc-500">
                      <span className="font-mono tabular-nums">
                        {item.unitsConsumed.toLocaleString()} {item.unitName}
                        {item.maintenanceCost > 0 &&
                          ` ($${item.baseSoftwareCost} VPS + $${item.maintenanceCost} labor)`}
                      </span>
                      <a
                        href={partner.url}
                        target="_blank"
                        rel="sponsored noopener noreferrer"
                        className="inline-flex items-center gap-0.5 font-medium text-zinc-700 underline decoration-zinc-300 underline-offset-2 hover:text-zinc-950 hover:decoration-zinc-950"
                      >
                        {partner.ctaLabel}
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Breakdown Matrix (Hidden in compact mode) */}
      {!compact && (
        <div className="grid gap-4 md:grid-cols-2">
          {sortedResults.map((item) => {
            const partner = AFFILIATES[item.id];
            return (
              <div
                key={item.id}
                className={`flex flex-col justify-between rounded-xl border bg-white p-5 ${
                  item.isRecommended ? "border-zinc-950" : "border-zinc-200"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2 border-b border-zinc-100 pb-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-base font-bold text-zinc-950">
                          {item.name}
                        </h3>
                        {item.isRecommended && (
                          <span className="rounded bg-zinc-950 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-white">
                            BEST VALUE
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-xs text-zinc-500">{item.planName}</p>
                    </div>
                    <div className="text-right font-mono tabular-nums">
                      <div className="text-lg font-bold text-zinc-950">
                        ${item.monthlyCost.toLocaleString()}
                        <span className="text-xs font-normal text-zinc-400">/mo</span>
                      </div>
                      <div className="text-[11px] text-zinc-400">
                        ${item.annualCost.toLocaleString()}/yr
                      </div>
                    </div>
                  </div>

                  <p className="mt-3 text-xs text-zinc-600">
                    <span className="font-semibold text-zinc-900">Best for:</span>{" "}
                    {item.bestFor}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-zinc-400">
                    {item.billingMetricLabel}
                  </p>

                  <ul className="mt-3.5 space-y-1.5 text-xs text-zinc-700">
                    {item.pros.map((pro) => (
                      <li key={pro} className="flex items-start gap-2">
                        <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-emerald-600" />
                        <span>{pro}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 border-t border-zinc-100 pt-3.5">
                  <a
                    href={partner.url}
                    target="_blank"
                    rel="sponsored noopener noreferrer"
                    className={`inline-flex w-full items-center justify-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors ${
                      item.isRecommended
                        ? "bg-zinc-950 text-white hover:bg-zinc-800"
                        : "border border-zinc-200 bg-white text-zinc-800 hover:border-zinc-400 hover:bg-zinc-50"
                    }`}
                  >
                    {partner.ctaLabel}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
