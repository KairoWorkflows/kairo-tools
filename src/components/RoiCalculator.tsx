"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { AFFILIATES } from "@/config/affiliates";
import { calculateAutomationRoi } from "@/lib/pricing";

export function RoiCalculator() {
  const [teamSize, setTeamSize] = useState(3);
  const [hoursPerWeek, setHoursPerWeek] = useState(6);
  const [hourlyRate, setHourlyRate] = useState(45);
  const [coveragePct, setCoveragePct] = useState(70);
  const [monthlyBudget, setMonthlyBudget] = useState(49);
  const [setupHours, setSetupHours] = useState(12);

  const output = useMemo(
    () =>
      calculateAutomationRoi({
        teamSize,
        repetitiveHoursPerWeekPerPerson: hoursPerWeek,
        hourlyLaborRate: hourlyRate,
        automationCoveragePct: coveragePct,
        monthlyToolBudget: monthlyBudget,
        setupHoursOneTime: setupHours,
      }),
    [teamSize, hoursPerWeek, hourlyRate, coveragePct, monthlyBudget, setupHours]
  );

  return (
    <div className="grid gap-5 lg:grid-cols-12 lg:items-start">
      {/* LEFT: Inputs */}
      <div className="rounded-xl border border-zinc-200 bg-white p-5 lg:col-span-5">
        <div className="border-b border-zinc-100 pb-3.5">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
            Team &amp; Process Inputs
          </span>
        </div>

        <div className="mt-4 space-y-4">
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <label htmlFor="roi-team" className="font-medium text-zinc-700">
                Team members affected
              </label>
              <span className="font-mono font-semibold text-zinc-950 tabular-nums">
                {teamSize}
              </span>
            </div>
            <input
              id="roi-team"
              type="range"
              min={1}
              max={25}
              value={teamSize}
              onChange={(e) => setTeamSize(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <label htmlFor="roi-hours" className="font-medium text-zinc-700">
                Manual hours / week / person
              </label>
              <span className="font-mono font-semibold text-zinc-950 tabular-nums">
                {hoursPerWeek} hrs
              </span>
            </div>
            <input
              id="roi-hours"
              type="range"
              min={1}
              max={30}
              value={hoursPerWeek}
              onChange={(e) => setHoursPerWeek(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <label htmlFor="roi-rate" className="font-medium text-zinc-700">
                Loaded hourly rate (USD)
              </label>
              <span className="font-mono font-semibold text-zinc-950 tabular-nums">
                ${hourlyRate}/hr
              </span>
            </div>
            <input
              id="roi-rate"
              type="range"
              min={15}
              max={200}
              step={5}
              value={hourlyRate}
              onChange={(e) => setHourlyRate(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <label htmlFor="roi-cov" className="font-medium text-zinc-700">
                Expected automation coverage
              </label>
              <span className="font-mono font-semibold text-zinc-950 tabular-nums">
                {coveragePct}%
              </span>
            </div>
            <input
              id="roi-cov"
              type="range"
              min={20}
              max={95}
              step={5}
              value={coveragePct}
              onChange={(e) => setCoveragePct(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <label htmlFor="roi-budget" className="font-medium text-zinc-700">
                Monthly software / VPS stack
              </label>
              <span className="font-mono font-semibold text-zinc-950 tabular-nums">
                ${monthlyBudget}/mo
              </span>
            </div>
            <input
              id="roi-budget"
              type="range"
              min={9}
              max={500}
              step={10}
              value={monthlyBudget}
              onChange={(e) => setMonthlyBudget(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <label htmlFor="roi-setup" className="font-medium text-zinc-700">
                One-time build / setup hours
              </label>
              <span className="font-mono font-semibold text-zinc-950 tabular-nums">
                {setupHours} hrs
              </span>
            </div>
            <input
              id="roi-setup"
              type="range"
              min={2}
              max={60}
              step={2}
              value={setupHours}
              onChange={(e) => setSetupHours(Number(e.target.value))}
              className="w-full"
            />
          </div>
        </div>
      </div>

      {/* RIGHT: KPI Ledger + Starter Stack */}
      <div className="space-y-4 lg:col-span-7">
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-emerald-200 bg-white p-5">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
              Net Annual Savings
            </span>
            <p className="mt-2 font-mono text-3xl font-bold text-zinc-950 tabular-nums">
              ${output.netAnnualSavings.toLocaleString()}
            </p>
            <p className="mt-1 text-xs text-zinc-500">
              After software + setup labor
            </p>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-5">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
              Hours Reclaimed / Year
            </span>
            <p className="mt-2 font-mono text-3xl font-bold text-zinc-950 tabular-nums">
              {output.hoursSavedPerYear.toLocaleString()}h
            </p>
            <p className="mt-1 text-xs text-zinc-500">
              {output.hoursSavedPerMonth} hrs saved every month
            </p>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-5">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
              Year-1 Net ROI
            </span>
            <p className="mt-2 font-mono text-3xl font-bold text-zinc-950 tabular-nums">
              {output.firstYearRoiPct.toLocaleString()}%
            </p>
            <p className="mt-1 text-xs text-zinc-500">
              ${output.netMonthlySavings.toLocaleString()}/mo net value
            </p>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-5">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
              Payback Period
            </span>
            <p className="mt-2 font-mono text-3xl font-bold text-zinc-950 tabular-nums">
              {output.paybackDays > 365 ? "365+d" : `${output.paybackDays} days`}
            </p>
            <p className="mt-1 text-xs text-zinc-500">
              Time to recover setup hours
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-zinc-200 bg-white p-5">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
            Low-Overhead Stack
          </p>
          <p className="mt-1 text-xs text-zinc-600">
            Keep software spend under $30/mo so nearly 100% of reclaimed hours drop
            straight to profit.
          </p>
          <div className="mt-3.5 grid gap-2.5 sm:grid-cols-3">
            {(["make", "hostinger", "n8n"] as const).map((key) => {
              const partner = AFFILIATES[key];
              return (
                <a
                  key={key}
                  href={partner.url}
                  target="_blank"
                  rel="sponsored noopener noreferrer"
                  className="group flex flex-col justify-between rounded-lg border border-zinc-200 p-3 transition-colors hover:border-zinc-400 hover:bg-zinc-50/70"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-zinc-950">
                      {partner.name}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400 group-hover:text-zinc-950" />
                  </div>
                  <span className="mt-2 text-[11px] font-medium text-emerald-700">
                    {partner.ctaLabel}
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
