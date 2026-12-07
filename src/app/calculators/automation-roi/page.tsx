import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AffiliateDisclosureBar } from "@/components/AffiliateDisclosureBar";
import { RoiCalculator } from "@/components/RoiCalculator";

export const metadata: Metadata = {
  title: "Workflow Automation ROI & Payback Period Calculator (2026)",
  description:
    "Calculate hours reclaimed per year, net annual profit, and exact payback period in days for automating repetitive workflows with Make.com or n8n.",
};

export default function AutomationRoiPage() {
  return (
    <>
      <AffiliateDisclosureBar />
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="max-w-3xl">
          <span className="inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-800">
            Business Case Builder
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            Workflow Automation ROI & Payback Calculator
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Pitching an automation project to your boss, client, or co-founder? Model
            reclaimed team hours, one-time build labor, and exact payback days below.
          </p>
        </div>

        <div className="mt-8">
          <RoiCalculator />
        </div>

        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <h2 className="text-lg font-bold text-slate-950">
            Next Step: Lock In the Lowest Software Cost
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Once you validate the labor ROI, make sure your automation tool bill does not
            eat your savings as volume scales.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href="/calculators/automation-cost"
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-950 px-4 py-2.5 text-xs font-semibold text-white hover:bg-slate-800"
            >
              Compare Zapier vs Make vs n8n <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/calculators/ai-voice-video"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-100"
            >
              Estimate AI Voice & Video Costs <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
