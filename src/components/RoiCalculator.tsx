"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Clock, DollarSign, TrendingUp, Zap } from "lucide-react";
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
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div>
            <div className="flex justify-between text-sm">
              <label htmlFor="roi-team" className="font-semibold text-slate-900">
                Team Members Affected
              </label>
              <span className="font-mono font-bold text-slate-950 tabular-nums">
                {teamSize} {teamSize === 1 ? "person" : "people"}
              </span>
            </div>
            <input
              id="roi-team"
              type="range"
              min={1}
              max={25}
              value={teamSize}
              onChange={(e) => setTeamSize(Number(e.target.value))}
              className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-slate-950"
            />
          </div>

          <div>
            <div className="flex justify-between text-sm">
              <label htmlFor="roi-hours" className="font-semibold text-slate-900">
                Manual Hours / Week / Person
              </label>
              <span className="font-mono font-bold text-slate-950 tabular-nums">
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
              className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-slate-950"
            />
          </div>

          <div>
            <div className="flex justify-between text-sm">
              <label htmlFor="roi-rate" className="font-semibold text-slate-900">
                Loaded Hourly Rate (USD)
              </label>
              <span className="font-mono font-bold text-slate-950 tabular-nums">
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
              className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-slate-950"
            />
          </div>

          <div>
            <div className="flex justify-between text-sm">
              <label htmlFor="roi-cov" className="font-semibold text-slate-900">
                Expected Automation Coverage
              </label>
              <span className="font-mono font-bold text-slate-950 tabular-nums">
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
              className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-slate-950"
            />
          </div>

          <div>
            <div className="flex justify-between text-sm">
              <label htmlFor="roi-budget" className="font-semibold text-slate-900">
                Monthly Software / VPS Stack
              </label>
              <span className="font-mono font-bold text-slate-950 tabular-nums">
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
              className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-slate-950"
            />
          </div>

          <div>
            <div className="flex justify-between text-sm">
              <label htmlFor="roi-setup" className="font-semibold text-slate-900">
                One-Time Build / Setup Hours
              </label>
              <span className="font-mono font-bold text-slate-950 tabular-nums">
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
              className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-slate-950"
            />
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
            <DollarSign className="h-4 w-4" />
            Net Annual Savings
          </div>
          <p className="mt-2 font-mono text-3xl font-extrabold text-emerald-900 tabular-nums">
            ${output.netAnnualSavings.toLocaleString()}
          </p>
          <p className="mt-1 text-xs text-emerald-700">
            After software + setup labor
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
            <Clock className="h-4 w-4" />
            Hours Reclaimed / Year
          </div>
          <p className="mt-2 font-mono text-3xl font-extrabold text-slate-950 tabular-nums">
            {output.hoursSavedPerYear.toLocaleString()}h
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {output.hoursSavedPerMonth} hours saved every month
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
            <TrendingUp className="h-4 w-4" />
            Year-1 Net ROI
          </div>
          <p className="mt-2 font-mono text-3xl font-extrabold text-slate-950 tabular-nums">
            {output.firstYearRoiPct.toLocaleString()}%
          </p>
          <p className="mt-1 text-xs text-slate-500">
            ${output.netMonthlySavings.toLocaleString()}/mo recurring value
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
            <Zap className="h-4 w-4" />
            Payback Period
          </div>
          <p className="mt-2 font-mono text-3xl font-extrabold text-slate-950 tabular-nums">
            {output.paybackDays > 365 ? "365+d" : `${output.paybackDays} days`}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Time to recover setup investment
          </p>
        </div>
      </div>

      {/* Recommended Low-Cost Starter Stack */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <h3 className="text-base font-bold text-slate-950">
          Recommended Low-Overhead Automation Stack to Capture This ROI
        </h3>
        <p className="mt-1 text-xs text-slate-500">
          Keep your software bill under $30/mo so nearly 100% of reclaimed labor turns into
          margin.
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {(["make", "hostinger", "n8n"] as const).map((key) => {
            const partner = AFFILIATES[key];
            return (
              <a
                key={key}
                href={partner.url}
                target="_blank"
                rel="sponsored noopener noreferrer"
                className="group flex flex-col justify-between rounded-xl border border-slate-200 p-4 transition-all hover:border-slate-400 hover:bg-slate-50/70"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-slate-950">
                      {partner.name}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-slate-950" />
                  </div>
                  <p className="mt-1 text-xs text-slate-500">{partner.tagline}</p>
                </div>
                <span className="mt-3 text-xs font-semibold text-emerald-700">
                  {partner.ctaLabel} →
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}
