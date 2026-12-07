"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Calculator, Menu, X, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { SITE_CONFIG } from "@/config/site";

const NAV_ITEMS = [
  { href: "/calculators/automation-cost", label: "Automation Cost" },
  { href: "/calculators/llm-api-cost", label: "LLM API Cost" },
  { href: "/calculators/ai-voice-video", label: "AI Voice & Video" },
  { href: "/calculators/automation-roi", label: "ROI" },
  { href: "/compare", label: "Comparisons" },
];

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link href="/" className="group flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-950 text-white shadow-sm transition-transform group-hover:scale-105">
            <Calculator className="h-4 w-4" />
          </span>
          <div className="flex flex-col">
            <span className="text-base font-bold tracking-tight text-slate-950 leading-none">
              {SITE_CONFIG.name}
            </span>
            <span className="mt-0.5 text-[11px] font-medium text-slate-500 leading-none">
              by {SITE_CONFIG.brandParent}
            </span>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const active =
              pathname === item.href ||
              (item.href === "/compare" && pathname?.startsWith("/compare"));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-slate-100 text-slate-950"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={SITE_CONFIG.twitterUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-100 hover:text-slate-950"
          >
            {SITE_CONFIG.twitterHandle}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-50 md:hidden"
          aria-label="Toggle navigation"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-950"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={SITE_CONFIG.twitterUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-lg bg-slate-950 px-3 py-2.5 text-sm font-semibold text-white"
            >
              Follow {SITE_CONFIG.twitterHandle}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
