"use client";

import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Server,
  Sparkles,
  TrendingDown,
  AlertCircle,
} from "lucide-react";
import { AFFILIATES } from "@/config/affiliates";
import {
  calculateAutomationCosts,
  type BillingCycle,
} from "@/lib/pricing";

interface AutomationCalculatorProps {
  initialRuns?: number;
  initialSteps?: number;
  initialBilling?: BillingCycle;
  initialIncludeMaintenance?: boolean;
  compact?: boolean;
}

const PRESETS = [
  { label: "Solo Creator", desc: "2K runs • 4 steps", runs: 2000, steps: 4 },
  { label: "Agency Lead Ops", desc: "10K runs • 6 steps", runs: 10000, steps: 6 },
  { label: "AI Agent Pipeline", desc: "5K runs • 15 steps", runs: 5000, steps: 15 },
  { label: "High-Volume Scale", desc: "40K runs • 8 steps", runs: 40000, steps: 8 },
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

  const maxMonthlyCost = Math.max(
    ...output.results.map((r) => r.monthlyCost),
    1
  );

  const handleCopySummary = async () => {
    const lines = [
      `Automation Cost Comparison (${runsPerMonth.toLocaleString()} runs/mo x ${stepsPerRun} steps, ${billing} billing):`,
      ...output.results.map(
        (r) =>
          `- ${r.name} (${r.planName}): $${r.monthlyCost.toLocaleString()}/mo ($${r.annualCost.toLocaleString()}/yr)`
      ),
      `Lowest cost option: ${output.cheapest.name} — saves $${output.annualSavingsVsZapier.toLocaleString()}/yr vs Zapier.`,
      `Calculated via KairoTools`,
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div className="space-y-6">
      {/* Control Panel */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7">
        {/* Preset Chips + Billing Switch */}
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 lg:flex-row lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Quick Scenario Presets
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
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
                    className={`rounded-lg border px-3 py-1.5 text-left text-xs transition-all ${
                      isActive
                        ? "border-slate-950 bg-slate-950 text-white shadow-xs"
                        : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100"
                    }`}
                  >
                    <span className="font-semibold">{preset.label}</span>
                    <span
                      className={`ml-1.5 ${
                        isActive ? "text-slate-300" : "text-slate-400"
                      }`}
                    >
                      ({preset.desc})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-2 self-start rounded-xl border border-slate-200 bg-slate-50 p-1 lg:self-center">
            <button
              type="button"
              onClick={() => setBilling("annual")}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
                billing === "annual"
                  ? "bg-white text-slate-950 shadow-xs"
                  : "text-slate-600 hover:text-slate-950"
              }`}
            >
              Annual Billing{" "}
              <span className="ml-1 text-emerald-600">Save ~25%</span>
            </button>
            <button
              type="button"
              onClick={() => setBilling("monthly")}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
                billing === "monthly"
                  ? "bg-white text-slate-950 shadow-xs"
                  : "text-slate-600 hover:text-slate-950"
              }`}
            >
              Monthly
            </button>
          </div>
        </div>

        {/* Sliders */}
        <div className="mt-6 grid gap-8 md:grid-cols-2">
          {/* Runs per month */}
          <div>
            <div className="flex items-baseline justify-between">
              <label
                htmlFor="runs-slider"
                className="text-sm font-semibold text-slate-900"
              >
                Workflow Runs per Month
              </label>
              <div className="flex items-center gap-1.5">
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
                  aria-label="Workflow runs per month numeric input"
                  className="w-28 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-right font-mono text-sm font-bold text-slate-950 tabular-nums focus:border-blue-600 focus:bg-white focus:outline-none"
                />
                <span className="text-xs text-slate-500">runs/mo</span>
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
              className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-slate-950"
            />
            <div className="mt-1.5 flex justify-between text-[11px] text-slate-400 tabular-nums">
              <span>500</span>
              <span>10,000</span>
              <span>50,000</span>
              <span>100,000+</span>
            </div>
          </div>

          {/* Steps per run */}
          <div>
            <div className="flex items-baseline justify-between">
              <label
                htmlFor="steps-slider"
                className="text-sm font-semibold text-slate-900"
              >
                Average Steps / Modules per Run
              </label>
              <div className="flex items-center gap-1.5">
                <span className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-sm font-bold text-slate-950 tabular-nums">
                  {stepsPerRun}
                </span>
                <span className="text-xs text-slate-500">steps</span>
              </div>
            </div>
            <input
              id="steps-slider"
              type="range"
              min={2}
              max={25}
              step={1}
              value={stepsPerRun}
              onChange={(e) => setStepsPerRun(Number(e.target.value))}
              className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-slate-950"
            />
            <div className="mt-1.5 flex justify-between text-[11px] text-slate-400 tabular-nums">
              <span>2 (Simple)</span>
              <span>6 (CRM Sync)</span>
              <span>15 (AI Agent)</span>
              <span>25 (Complex)</span>
            </div>
          </div>
        </div>

        {/* Honest Self-Hosting Maintenance Toggle */}
        <div className="mt-6 rounded-xl border border-slate-200/90 bg-slate-50/70 p-4">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <label className="flex cursor-pointer items-center gap-3">
              <input
                type="checkbox"
                checked={includeVpsMaintenance}
                onChange={(e) => setIncludeVpsMaintenance(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 accent-slate-950"
              />
              <div>
                <span className="flex items-center gap-1.5 text-sm font-semibold text-slate-900">
                  <Server className="h-3.5 w-3.5 text-slate-500" />
                  Factor in Hidden VPS Maintenance Time (Realistic TCO)
                </span>
                <p className="text-xs text-slate-500">
                  Add your monthly DevOps time for self-hosted n8n updates & backups to
                  compare true total cost fairly.
                </p>
              </div>
            </label>

            {includeVpsMaintenance && (
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-1.5 text-xs">
                  <input
                    type="number"
                    min={0.5}
                    max={10}
                    step={0.5}
                    value={maintenanceHours}
                    onChange={(e) =>
                      setMaintenanceHours(Math.max(0.5, Number(e.target.value) || 1))
                    }
                    className="w-16 rounded-md border border-slate-200 bg-white px-2 py-1 font-mono font-semibold text-slate-900 tabular-nums"
                  />
                  <span className="text-slate-500">hrs/mo ×</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs">
                  <span className="text-slate-500">$</span>
                  <input
                    type="number"
                    min={10}
                    max={250}
                    step={5}
                    value={hourlyRate}
                    onChange={(e) =>
                      setHourlyRate(Math.max(10, Number(e.target.value) || 40))
                    }
                    className="w-16 rounded-md border border-slate-200 bg-white px-2 py-1 font-mono font-semibold text-slate-900 tabular-nums"
                  />
                  <span className="text-slate-500">/hr</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Winner Summary Banner */}
      <div className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-teal-50/40 p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-800">
              <TrendingDown className="h-3.5 w-3.5" />
              Lowest Total Cost for Your Workload
            </div>
            <h2 className="text-xl font-bold tracking-tight text-slate-950 sm:text-2xl">
              {output.cheapest.name}{" "}
              <span className="font-mono text-emerald-700 tabular-nums">
                ${output.cheapest.monthlyCost.toLocaleString()}/mo
              </span>
            </h2>
            <p className="text-sm text-slate-600">
              Saves{" "}
              <strong className="font-mono font-bold text-emerald-700 tabular-nums">
                ${output.annualSavingsVsZapier.toLocaleString()}/year
              </strong>{" "}
              compared to Zapier (${output.zapierCost.annualCost.toLocaleString()}/yr) for{" "}
              <span className="font-medium text-slate-900 tabular-nums">
                {runsPerMonth.toLocaleString()} runs × {stepsPerRun} steps
              </span>
              .
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 shadow-xs transition-colors hover:bg-slate-50"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  Copied Breakdown
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy Breakdown
                </>
              )}
            </button>
            <a
              href={AFFILIATES[output.cheapest.id].url}
              target="_blank"
              rel="sponsored noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-950 px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-slate-800"
            >
              {AFFILIATES[output.cheapest.id].ctaLabel}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Visual Bar Chart Comparison */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-950">
            Monthly Cost Comparison ({billing === "annual" ? "Annual Plan" : "Monthly Plan"})
          </h3>
          <span className="text-xs text-slate-500">Lower bar = Higher savings</span>
        </div>
        <div className="space-y-3.5">
          {output.results.map((item) => {
            const pct = Math.max(4, Math.round((item.monthlyCost / maxMonthlyCost) * 100));
            return (
              <div key={item.id} className="space-y-1">
                <div className="flex items-baseline justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-slate-900">{item.name}</span>
                    <span className="hidden text-slate-400 sm:inline">
                      {item.planName}
                    </span>
                    {item.isRecommended && (
                      <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                        Cheapest
                      </span>
                    )}
                  </div>
                  <div className="font-mono font-bold text-slate-950 tabular-nums">
                    ${item.monthlyCost.toLocaleString()}/mo
                    <span className="ml-1.5 font-normal text-slate-400">
                      (${item.annualCost.toLocaleString()}/yr)
                    </span>
                  </div>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      item.isRecommended
                        ? "bg-emerald-600"
                        : item.id === "zapier"
                        ? "bg-rose-500/85"
                        : "bg-slate-800"
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 4 Detailed Platform Cards */}
      {!compact && (
        <div className="grid gap-4 md:grid-cols-2">
          {output.results.map((item) => {
            const partner = AFFILIATES[item.id];
            return (
              <div
                key={item.id}
                className={`flex flex-col justify-between rounded-2xl border p-5 transition-shadow hover:shadow-md ${
                  item.isRecommended
                    ? "border-emerald-300 bg-white ring-1 ring-emerald-200"
                    : "border-slate-200 bg-white"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-lg font-bold text-slate-950">
                          {item.name}
                        </h3>
                        {item.isRecommended && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-800">
                            <Sparkles className="h-3 w-3" />
                            Best Value
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-xs font-medium text-slate-500">
                        Recommended tier: <span className="text-slate-700">{item.planName}</span>
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="font-mono text-2xl font-extrabold text-slate-950 tabular-nums">
                        ${item.monthlyCost.toLocaleString()}
                        <span className="text-xs font-medium text-slate-400">/mo</span>
                      </div>
                      <div className="font-mono text-xs text-slate-500 tabular-nums">
                        ${item.annualCost.toLocaleString()}/year
                      </div>
                    </div>
                  </div>

                  {/* Usage meter */}
                  <div className="mt-4 rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Estimated Usage:</span>
                      <span className="font-mono font-semibold text-slate-900 tabular-nums">
                        {item.unitsConsumed.toLocaleString()} {item.unitName}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-slate-500">
                      {item.billingMetricLabel}
                    </p>
                    {item.maintenanceCost > 0 && (
                      <p className="mt-1 flex items-center gap-1 text-[11px] font-medium text-amber-700">
                        <AlertCircle className="h-3 w-3" />
                        Includes ${item.baseSoftwareCost}/mo VPS + ${item.maintenanceCost}
                        /mo maintenance time
                      </p>
                    )}
                  </div>

                  <p className="mt-3 text-xs text-slate-600">
                    <strong className="text-slate-900">Best for:</strong> {item.bestFor}
                  </p>

                  <div className="mt-3.5 space-y-1.5">
                    {item.pros.map((pro) => (
                      <div
                        key={pro}
                        className="flex items-start gap-2 text-xs text-slate-700"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                        <span>{pro}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <a
                    href={partner.url}
                    target="_blank"
                    rel="sponsored noopener noreferrer"
                    className={`inline-flex w-full items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors ${
                      item.isRecommended
                        ? "bg-emerald-600 text-white hover:bg-emerald-700"
                        : item.id === "zapier"
                        ? "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                        : "bg-slate-950 text-white hover:bg-slate-800"
                    }`}
                  >
                    {partner.ctaLabel}
                    <ArrowUpRight className="h-4 w-4" />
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
