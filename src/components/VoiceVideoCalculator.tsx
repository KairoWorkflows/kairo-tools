"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Check, Mic, Sparkles, Video } from "lucide-react";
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
  desc: string;
  defaultVideos: number;
  defaultMinutes: number;
}> = [
  {
    id: "youtube",
    label: "Faceless YouTube",
    desc: "Long-form 8-15 min videos",
    defaultVideos: 12,
    defaultMinutes: 10,
  },
  {
    id: "shorts",
    label: "Shorts / Reels / TikTok",
    desc: "Daily 1-2 min vertical clips",
    defaultVideos: 30,
    defaultMinutes: 1.5,
  },
  {
    id: "podcast",
    label: "Podcast / Audiobook",
    desc: "Voice-first narration",
    defaultVideos: 8,
    defaultMinutes: 25,
  },
  {
    id: "course",
    label: "Course / Explainer",
    desc: "Tutorials & SaaS demos",
    defaultVideos: 15,
    defaultMinutes: 6,
  },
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
    <div className="space-y-6">
      {/* Control Panel */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 lg:flex-row lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Content Format
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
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
                    className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all ${
                      active
                        ? "border-slate-950 bg-slate-950 text-white"
                        : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    {opt.label}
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
              Annual <span className="ml-1 text-emerald-600">2 Mos Free</span>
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

        <div className="mt-6 grid gap-7 md:grid-cols-3">
          {/* Videos per month */}
          <div>
            <div className="flex items-baseline justify-between">
              <label
                htmlFor="videos-slider"
                className="text-sm font-semibold text-slate-900"
              >
                Videos / Episodes per Month
              </label>
              <span className="font-mono text-sm font-bold text-slate-950 tabular-nums">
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
              className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-slate-950"
            />
            <div className="mt-1.5 flex justify-between text-[11px] text-slate-400">
              <span>1/mo</span>
              <span>15/mo</span>
              <span>30/mo</span>
              <span>60/mo</span>
            </div>
          </div>

          {/* Avg minutes */}
          <div>
            <div className="flex items-baseline justify-between">
              <label
                htmlFor="minutes-slider"
                className="text-sm font-semibold text-slate-900"
              >
                Avg. Length (Minutes)
              </label>
              <span className="font-mono text-sm font-bold text-slate-950 tabular-nums">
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
              className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-slate-950"
            />
            <div className="mt-1.5 flex justify-between text-[11px] text-slate-400">
              <span>1m</span>
              <span>10m</span>
              <span>25m</span>
              <span>45m</span>
            </div>
          </div>

          {/* Retake Buffer */}
          <div>
            <div className="flex items-baseline justify-between">
              <label
                htmlFor="retake-slider"
                className="text-sm font-semibold text-slate-900"
              >
                Retake / Regen Buffer
              </label>
              <span className="font-mono text-sm font-bold text-slate-950 tabular-nums">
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
              className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-slate-950"
            />
            <div className="mt-1.5 flex justify-between text-[11px] text-slate-400">
              <span>0% (Perfect)</span>
              <span>+35% (Realistic)</span>
              <span>+100%</span>
            </div>
          </div>
        </div>

        {/* Summary metric strip */}
        <div className="mt-6 grid grid-cols-1 gap-3 rounded-xl bg-slate-50 p-4 sm:grid-cols-3">
          <div>
            <p className="text-[11px] font-medium text-slate-500">
              Finished Output / Month
            </p>
            <p className="mt-0.5 font-mono text-lg font-bold text-slate-950 tabular-nums">
              {output.finishedMinutesPerMonth.toLocaleString()} mins
            </p>
          </div>
          <div>
            <p className="text-[11px] font-medium text-slate-500">
              Billable Minutes (incl. retakes)
            </p>
            <p className="mt-0.5 font-mono text-lg font-bold text-slate-950 tabular-nums">
              {output.billableMinutesPerMonth.toLocaleString()} mins
            </p>
          </div>
          <div>
            <p className="text-[11px] font-medium text-slate-500">
              Estimated ElevenLabs Credits
            </p>
            <p className="mt-0.5 font-mono text-lg font-bold text-slate-950 tabular-nums">
              {output.estimatedCharactersPerMonth.toLocaleString()} chars
            </p>
          </div>
        </div>
      </div>

      {/* Savings Callout */}
      <div className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-teal-50/40 p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800">
              <Sparkles className="h-3 w-3" />
              AI Production Advantage
            </span>
            <p className="mt-1.5 text-lg font-bold text-slate-950">
              Save{" "}
              <span className="font-mono text-emerald-700 tabular-nums">
                ${output.monthlySavingsVsHuman.toLocaleString()}/month
              </span>{" "}
              (${output.annualSavingsVsHuman.toLocaleString()}/year) vs freelance production
            </p>
          </div>
          <div className="flex gap-2">
            <a
              href={AFFILIATES.elevenlabs.url}
              target="_blank"
              rel="sponsored noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-xl bg-slate-950 px-4 py-2.5 text-xs font-semibold text-white hover:bg-slate-800"
            >
              Try ElevenLabs Free
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={AFFILIATES.fliki.url}
              target="_blank"
              rel="sponsored noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-50"
            >
              Try Fliki Free
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* 3 Option Cards */}
      <div className="grid gap-4 lg:grid-cols-3">
        {output.options.map((opt) => {
          const isHuman = opt.id === "human";
          const partner = !isHuman ? AFFILIATES[opt.id as "elevenlabs" | "fliki"] : null;
          return (
            <div
              key={opt.id}
              className={`flex flex-col justify-between rounded-2xl border p-5 ${
                opt.isRecommended
                  ? "border-emerald-300 bg-white ring-1 ring-emerald-200"
                  : isHuman
                  ? "border-slate-200 bg-slate-50/70"
                  : "border-slate-200 bg-white"
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-1.5">
                      {opt.id === "elevenlabs" && (
                        <Mic className="h-4 w-4 text-slate-700" />
                      )}
                      {opt.id === "fliki" && (
                        <Video className="h-4 w-4 text-slate-700" />
                      )}
                      <h3 className="text-base font-bold text-slate-950">{opt.name}</h3>
                    </div>
                    <p className="mt-1 text-xs text-slate-500">{opt.planName}</p>
                  </div>
                  {opt.isRecommended && (
                    <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                      Recommended
                    </span>
                  )}
                </div>

                <div className="mt-4 flex items-baseline gap-1.5">
                  <span className="font-mono text-3xl font-extrabold text-slate-950 tabular-nums">
                    ${opt.monthlyCost.toLocaleString()}
                  </span>
                  <span className="text-xs text-slate-500">/mo</span>
                  <span className="ml-auto font-mono text-xs font-semibold text-slate-600 tabular-nums">
                    ${opt.costPerFinishedMin}/min
                  </span>
                </div>

                <p className="mt-1 font-mono text-xs text-slate-400 tabular-nums">
                  ${opt.annualCost.toLocaleString()} / year • {opt.includedCapacity}
                </p>

                <div className="mt-4 space-y-2 border-t border-slate-100 pt-3 text-xs text-slate-600">
                  <p className="flex items-start gap-1.5">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                    <span>
                      <strong className="text-slate-900">Best for:</strong> {opt.bestFor}
                    </span>
                  </p>
                  <p className="leading-relaxed text-slate-500">{opt.notes}</p>
                </div>
              </div>

              {partner && (
                <div className="mt-5 pt-2">
                  <a
                    href={partner.url}
                    target="_blank"
                    rel="sponsored noopener noreferrer"
                    className={`inline-flex w-full items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors ${
                      opt.isRecommended
                        ? "bg-emerald-600 text-white hover:bg-emerald-700"
                        : "bg-slate-950 text-white hover:bg-slate-800"
                    }`}
                  >
                    {partner.ctaLabel}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
