import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";

export function AffiliateDisclosureBar() {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-3 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200/80 pb-2.5 text-[11px] text-zinc-500">
        <span className="font-mono">
          AUDIT: {SITE_CONFIG.lastPricingAudit.toUpperCase()} · CLIENT-SIDE
        </span>
        <span>
          Reader-supported via affiliate links at zero extra cost.{" "}
          <Link
            href="/disclosure"
            className="text-zinc-700 underline underline-offset-2 hover:text-zinc-950"
          >
            Disclosure
          </Link>
        </span>
      </div>
    </div>
  );
}
