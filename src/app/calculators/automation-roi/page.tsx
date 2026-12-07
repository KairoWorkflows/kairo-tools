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
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="max-w-2xl">
          <h1 className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
            Workflow Automation ROI &amp; Payback Calculator
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600">
            Model reclaimed team hours, one-time build labor, net annual savings, and
            exact payback period in days.
          </p>
        </div>

        <div className="mt-6">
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
