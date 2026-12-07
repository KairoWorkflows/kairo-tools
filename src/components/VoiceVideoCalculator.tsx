"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { AFFILIATES } from "@/config/affiliates";
import {
  calculateVoiceVideoCosts,
  type BillingCycle,
  type MediaFormat,
} from "@/lib/pricing";

interface VoiceVideoCalculatorProps {
  initialVideos?: number;
  initialMinutes?: number;
  initialFormat?: MediaFormat;
  initialBilling?: BillingCycle;
  initialRetake?: number;
}

const FORMAT_OPTIONS: Array<{
  id: MediaFormat;
  label: string;
  meta: string;
  defaultVideos: number;
  defaultMinutes: number;
}> = [
  { id: "youtube", label: "YouTube", meta: "12 × 10m", defaultVideos: 12, defaultMinutes: 10 },
  { id: "shorts", label: "Shorts / Reels", meta: "30 × 1.5m", defaultVideos: 30, defaultMinutes: 1.5 },
  { id: "podcast", label: "Podcast / Book", meta: "8 × 25m", defaultVideos: 8, defaultMinutes: 25 },
  { id: "course", label: "Course", meta: "15 × 6m", defaultVideos: 15, defaultMinutes: 6 },
];

export function VoiceVideoCalculator({
  initialVideos = 12,
  initialMinutes = 10,
  initialFormat = "youtube",
  initialBilling = "annual",
  initialRetake = 1.35,
}: VoiceVideoCalculatorProps) {
  const [format, setFormat] = useState<MediaFormat>(initialFormat);
  const [videosPerMonth, setVideosPerMonth] = useState(initialVideos);
  const [avgMinutes, setAvgMinutes] = useState(initialMinutes);
  const [billing, setBilling] = useState<BillingCycle>(initialBilling);
  const [retakeMultiplier, setRetakeMultiplier] = useState(initialRetake);

  const output = useMemo(
    () =>
      calculateVoiceVideoCosts({
        videosPerMonth,
        avgMinutesPerVideo: avgMinutes,
        format,
        billing,
        retakeMultiplier,
      }),
    [videosPerMonth, avgMinutes, format, billing, retakeMultiplier]
  );

  return (
    <div className="grid gap-5 lg:grid-cols-12 lg:items-start">
      {/* LEFT: Production Inputs */}
      <div className="rounded-xl border border-zinc-200 bg-white p-5 lg:col-span-5">
        <div className="flex items-center justify-between border-b border-zinc-100 pb-3.5">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
            Monthly Output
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

        <div className="mt-4 grid grid-cols-2 gap-1.5">
          {FORMAT_OPTIONS.map((opt) => {
            const active = format === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setFormat(opt.id);
                  setVideosPerMonth(opt.defaultVideos);
                  setAvgMinutes(opt.defaultMinutes);
                }}
                className={`flex items-center justify-between rounded-md border px-2.5 py-1.5 text-left transition-colors ${
                  active
                    ? "border-zinc-950 bg-zinc-950 text-white"
                    : "border-zinc-200 bg-zinc-50/70 text-zinc-700 hover:border-zinc-300"
                }`}
              >
                <span className="text-xs font-medium">{opt.label}</span>
                <span
                  className={`font-mono text-[10px] tabular-nums ${
                    active ? "text-zinc-300" : "text-zinc-400"
                  }`}
                >
                  {opt.meta}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-5 space-y-4">
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <label htmlFor="videos-slider" className="font-medium text-zinc-700">
                Videos / episodes per month
              </label>
              <span className="font-mono font-semibold text-zinc-950 tabular-nums">
                {videosPerMonth}
              </span>
            </div>
            <input
              id="videos-slider"
              type="range"
              min={1}
              max={60}
              step={1}
              value={videosPerMonth}
              onChange={(e) => setVideosPerMonth(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <label htmlFor="minutes-slider" className="font-medium text-zinc-700">
                Average length (minutes)
              </label>
              <span className="font-mono font-semibold text-zinc-950 tabular-nums">
                {avgMinutes} min
              </span>
            </div>
            <input
              id="minutes-slider"
              type="range"
              min={1}
              max={45}
              step={0.5}
              value={avgMinutes}
              onChange={(e) => setAvgMinutes(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <label htmlFor="retake-slider" className="font-medium text-zinc-700">
                Retake / regeneration buffer
              </label>
              <span className="font-mono font-semibold text-zinc-950 tabular-nums">
                +{Math.round((retakeMultiplier - 1) * 100)}%
              </span>
            </div>
            <input
              id="retake-slider"
              type="range"
              min={1}
              max={2}
              step={0.05}
              value={retakeMultiplier}
              onChange={(e) => setRetakeMultiplier(Number(e.target.value))}
              className="w-full"
            />
          </div>
        </div>

        {/* Computed Volumes */}
        <div className="mt-5 grid grid-cols-3 gap-2 border-t border-zinc-100 pt-4 font-mono text-[11px] tabular-nums">
          <div>
            <span className="block text-zinc-400">FINISHED</span>
            <strong className="text-zinc-950">
              {output.finishedMinutesPerMonth}m
            </strong>
          </div>
          <div>
            <span className="block text-zinc-400">BILLABLE</span>
            <strong className="text-zinc-950">
              {output.billableMinutesPerMonth}m
            </strong>
          </div>
          <div>
            <span className="block text-zinc-400">CREDITS</span>
            <strong className="text-zinc-950">
              {Math.round(output.estimatedCharactersPerMonth / 1000)}K
            </strong>
          </div>
        </div>
      </div>

      {/* RIGHT: Comparison Ledger */}
      <div className="rounded-xl border border-zinc-200 bg-white p-5 lg:col-span-7">
        <div className="border-b border-zinc-100 pb-4">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
            Savings vs Freelance Production
          </p>
          <p className="mt-1 text-xl font-bold tracking-tight text-zinc-950">
            Save{" "}
            <span className="font-mono text-emerald-700 tabular-nums">
              ${output.monthlySavingsVsHuman.toLocaleString()}/mo
            </span>{" "}
            <span className="font-mono text-sm font-normal text-zinc-400 tabular-nums">
              (${output.annualSavingsVsHuman.toLocaleString()}/yr)
            </span>
          </p>
        </div>

        <div className="mt-4 space-y-3">
          {output.options.map((opt) => {
            const isHuman = opt.id === "human";
            const partner = !isHuman
              ? AFFILIATES[opt.id as "elevenlabs" | "fliki"]
              : null;
            return (
              <div
                key={opt.id}
                className={`rounded-lg border p-4 ${
                  opt.isRecommended
                    ? "border-emerald-200 bg-emerald-50/25"
                    : isHuman
                    ? "border-zinc-200 bg-zinc-50/60"
                    : "border-zinc-200 bg-white"
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-bold text-zinc-950">
                        {opt.name}
                      </h3>
                      {opt.isRecommended && (
                        <span className="rounded bg-emerald-100 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-800">
                          RECOMMENDED
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 font-mono text-[11px] text-zinc-500">
                      {opt.planName} · {opt.includedCapacity}
                    </p>
                  </div>

                  <div className="text-right font-mono tabular-nums">
                    <div className="text-lg font-bold text-zinc-950">
                      ${opt.monthlyCost.toLocaleString()}
                      <span className="text-xs font-normal text-zinc-400">/mo</span>
                    </div>
                    <div className="text-[11px] text-zinc-500">
                      ${opt.costPerFinishedMin}/min · ${opt.annualCost.toLocaleString()}/yr
                    </div>
                  </div>
                </div>

                <p className="mt-2.5 text-xs text-zinc-600">
                  <strong className="text-zinc-900">Best for:</strong> {opt.bestFor}.{" "}
                  <span className="text-zinc-500">{opt.notes}</span>
                </p>

                {partner && (
                  <div className="mt-3 flex justify-end">
                    <a
                      href={partner.url}
                      target="_blank"
                      rel="sponsored noopener noreferrer"
                      className={`inline-flex items-center gap-1 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                        opt.isRecommended
                          ? "bg-zinc-950 text-white hover:bg-zinc-800"
                          : "border border-zinc-200 bg-white text-zinc-800 hover:bg-zinc-50"
                      }`}
                    >
                      {partner.ctaLabel}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
