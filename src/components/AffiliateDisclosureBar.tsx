import Link from "next/link";
import { Info } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

export function AffiliateDisclosureBar() {
  return (
    <div className="border-b border-slate-200 bg-slate-50/90">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2 text-[11px] text-slate-600 sm:px-6">
        <p className="flex items-center gap-1.5">
          <Info className="h-3.5 w-3.5 shrink-0 text-slate-400" />
          <span>
            <strong className="font-semibold text-slate-700">Transparency:</strong>{" "}
            Pricing verified {SITE_CONFIG.lastPricingAudit}. Some links below are
            affiliate links—we may earn a commission at no extra cost to you.{" "}
            <Link href="/disclosure" className="underline hover:text-slate-950">
              Read disclosure
            </Link>
            .
          </span>
        </p>
      </div>
    </div>
  );
}
