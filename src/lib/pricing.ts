import type { AffiliateKey } from "@/config/affiliates";

export type BillingCycle = "annual" | "monthly";

export interface AutomationInput {
  runsPerMonth: number;
  stepsPerRun: number;
  billing: BillingCycle;
  includeVpsMaintenance: boolean;
  maintenanceHoursPerMonth: number;
  hourlyRateUsd: number;
}

export interface PlatformCostResult {
  id: AffiliateKey;
  name: string;
  planName: string;
  billingMetricLabel: string;
  unitsConsumed: number;
  unitName: string;
  monthlyCost: number;
  annualCost: number;
  baseSoftwareCost: number;
  maintenanceCost: number;
  isRecommended: boolean;
  bestFor: string;
  pros: string[];
  cons: string[];
}

export interface AutomationComparisonOutput {
  results: PlatformCostResult[];
  cheapest: PlatformCostResult;
  zapierCost: PlatformCostResult;
  annualSavingsVsZapier: number;
  monthlySavingsVsZapier: number;
}

/**
 * Zapier Professional / Team scaling reference (2026 verified tiers)
 * Zapier charges per task (action steps; triggers/filters are free).
 */
const ZAPIER_TIERS = [
  { tasks: 100, annual: 0, monthly: 0, plan: "Free (2-step max)" },
  { tasks: 750, annual: 19.99, monthly: 29.99, plan: "Professional 750" },
  { tasks: 2000, annual: 49, monthly: 73.5, plan: "Professional 2K" },
  { tasks: 5000, annual: 89, monthly: 133.5, plan: "Professional 5K" },
  { tasks: 10000, annual: 129, monthly: 193.5, plan: "Professional 10K" },
  { tasks: 20000, annual: 189, monthly: 283.5, plan: "Professional 20K" },
  { tasks: 50000, annual: 289, monthly: 433.5, plan: "Professional 50K" },
  { tasks: 100000, annual: 429, monthly: 643.5, plan: "Professional 100K" },
  { tasks: 200000, annual: 699, monthly: 1048.5, plan: "Team 200K" },
  { tasks: 500000, annual: 1399, monthly: 2098.5, plan: "Team 500K" },
  { tasks: 1000000, annual: 2499, monthly: 3748.5, plan: "Team 1M" },
  { tasks: 2000000, annual: 4499, monthly: 6748.5, plan: "Team 2M" },
];

/**
 * Make.com Core / Pro credit scaling reference (2026 verified tiers)
 * Every module execution (trigger + actions) consumes 1 credit.
 */
const MAKE_TIERS = [
  { credits: 1000, annual: 0, monthly: 0, plan: "Free (1K credits)" },
  { credits: 10000, annual: 12, monthly: 16, plan: "Core 10K" },
  { credits: 20000, annual: 22, monthly: 29, plan: "Core 20K" },
  { credits: 40000, annual: 42, monthly: 54, plan: "Core 40K" },
  { credits: 150000, annual: 130, monthly: 168, plan: "Core 150K" },
  { credits: 300000, annual: 249, monthly: 320, plan: "Pro 300K" },
  { credits: 500000, annual: 395, monthly: 510, plan: "Pro 500K" },
  { credits: 800000, annual: 615, monthly: 790, plan: "Pro 800K" },
  { credits: 1500000, annual: 1099, monthly: 1410, plan: "Teams 1.5M" },
  { credits: 3000000, annual: 2099, monthly: 2690, plan: "Teams 3M" },
];

/**
 * n8n Cloud execution tiers (2026 verified EUR converted to USD @ ~1.08)
 * 1 complete workflow run = 1 execution regardless of how many steps!
 */
const N8N_CLOUD_TIERS = [
  { executions: 2500, annual: 22, monthly: 26, plan: "Starter (2.5K execs)" },
  { executions: 10000, annual: 54, monthly: 65, plan: "Pro (10K execs)" },
  { executions: 50000, annual: 130, monthly: 156, plan: "Pro (50K execs)" },
  { executions: 100000, annual: 215, monthly: 258, plan: "Pro (100K execs)" },
  { executions: 250000, annual: 430, monthly: 516, plan: "Scale (250K execs)" },
];

/**
 * Hostinger KVM VPS tiers for self-hosted n8n Community Edition (2026 verified)
 */
function pickHostingerVps(runsPerMonth: number, stepsPerRun: number, billing: BillingCycle) {
  const workloadScore = runsPerMonth * Math.max(1, stepsPerRun / 4);
  if (workloadScore <= 25000) {
    return {
      plan: "Hostinger KVM 1 (1 vCPU, 4GB RAM)",
      monthlyCost: billing === "annual" ? 6.49 : 11.99,
    };
  }
  if (workloadScore <= 150000) {
    return {
      plan: "Hostinger KVM 2 (2 vCPU, 8GB RAM)",
      monthlyCost: billing === "annual" ? 8.79 : 14.99,
    };
  }
  if (workloadScore <= 500000) {
    return {
      plan: "Hostinger KVM 4 (4 vCPU, 16GB RAM)",
      monthlyCost: billing === "annual" ? 12.99 : 28.99,
    };
  }
  return {
    plan: "Hostinger KVM 8 (8 vCPU, 32GB RAM)",
    monthlyCost: billing === "annual" ? 25.99 : 49.99,
  };
}

function resolveTierPrice(
  tiers: Array<{ annual: number; monthly: number; plan: string }>,
  capacityKey: number[],
  needed: number,
  billing: BillingCycle,
  extraRatePer100k: number
): { cost: number; plan: string } {
  for (let i = 0; i < tiers.length; i++) {
    if (needed <= capacityKey[i]) {
      return {
        cost: billing === "annual" ? tiers[i].annual : tiers[i].monthly,
        plan: tiers[i].plan,
      };
    }
  }
  const last = tiers[tiers.length - 1];
  const lastCap = capacityKey[capacityKey.length - 1];
  const extraBlocks = Math.ceil((needed - lastCap) / 100000);
  const base = billing === "annual" ? last.annual : last.monthly;
  const multiplier = billing === "annual" ? 1 : 1.35;
  return {
    cost: Math.round(base + extraBlocks * extraRatePer100k * multiplier),
    plan: `${last.plan}+ (Custom Volume)`,
  };
}

export function calculateAutomationCosts(input: AutomationInput): AutomationComparisonOutput {
  const {
    runsPerMonth,
    stepsPerRun,
    billing,
    includeVpsMaintenance,
    maintenanceHoursPerMonth,
    hourlyRateUsd,
  } = input;

  // Zapier: trigger is free, each action step = 1 task. Multi-step (>1 action) requires paid plan.
  const zapierTasks = runsPerMonth * Math.max(1, stepsPerRun - 1);
  const zapierNeedsPaid = stepsPerRun > 2 || zapierTasks > 100;
  const zapierTiersToUse = zapierNeedsPaid ? ZAPIER_TIERS.slice(1) : ZAPIER_TIERS;
  const zapierResolved = resolveTierPrice(
    zapierTiersToUse,
    zapierTiersToUse.map((t) => t.tasks),
    zapierTasks,
    billing,
    185
  );

  // Make.com: every module (trigger + actions) = 1 credit
  const makeCredits = runsPerMonth * stepsPerRun;
  const makeResolved = resolveTierPrice(
    MAKE_TIERS,
    MAKE_TIERS.map((t) => t.credits),
    makeCredits,
    billing,
    65
  );

  // n8n Cloud: 1 execution per workflow run regardless of step count
  const n8nExecutions = runsPerMonth;
  const n8nResolved = resolveTierPrice(
    N8N_CLOUD_TIERS,
    N8N_CLOUD_TIERS.map((t) => t.executions),
    n8nExecutions,
    billing,
    150
  );

  // n8n Self-Hosted on Hostinger VPS
  const vps = pickHostingerVps(runsPerMonth, stepsPerRun, billing);
  const maintenanceCost = includeVpsMaintenance
    ? Math.round(maintenanceHoursPerMonth * hourlyRateUsd * 100) / 100
    : 0;
  const selfHostedTotal = Math.round((vps.monthlyCost + maintenanceCost) * 100) / 100;

  const rawResults: PlatformCostResult[] = [
    {
      id: "hostinger",
      name: "n8n Self-Hosted (VPS)",
      planName: vps.plan,
      billingMetricLabel: "Flat server cost — unlimited steps & executions",
      unitsConsumed: runsPerMonth,
      unitName: "executions",
      monthlyCost: selfHostedTotal,
      annualCost: Math.round(selfHostedTotal * 12),
      baseSoftwareCost: vps.monthlyCost,
      maintenanceCost,
      isRecommended: false,
      bestFor: "High-volume & multi-step AI agent pipelines",
      pros: [
        "Unlimited executions & unlimited steps per workflow",
        "1-click Docker template on Hostinger KVM",
        "Full data privacy & zero per-task tax",
      ],
      cons: [
        "Requires basic Docker/VPS updates (~1-2 hrs/mo)",
        "You manage backups & SSL certificates",
      ],
    },
    {
      id: "make",
      name: "Make.com",
      planName: makeResolved.plan,
      billingMetricLabel: "1 credit per module execution (trigger + actions)",
      unitsConsumed: makeCredits,
      unitName: "credits/mo",
      monthlyCost: makeResolved.cost,
      annualCost: Math.round(makeResolved.cost * 12),
      baseSoftwareCost: makeResolved.cost,
      maintenanceCost: 0,
      isRecommended: false,
      bestFor: "Visual builders, agencies & medium-volume ops",
      pros: [
        "Best visual scenario builder & data routers",
        "Zero server maintenance — 100% managed cloud",
        "Typically 60%-80% cheaper than Zapier",
      ],
      cons: [
        "Polling triggers & heavy loops burn credits fast",
        "Costs scale with step count inside workflows",
      ],
    },
    {
      id: "n8n",
      name: "n8n Cloud",
      planName: n8nResolved.plan,
      billingMetricLabel: "1 execution per full workflow run (steps are free)",
      unitsConsumed: n8nExecutions,
      unitName: "executions/mo",
      monthlyCost: n8nResolved.cost,
      annualCost: Math.round(n8nResolved.cost * 12),
      baseSoftwareCost: n8nResolved.cost,
      maintenanceCost: 0,
      isRecommended: false,
      bestFor: "Complex 10+ step AI chains without DevOps",
      pros: [
        "Steps & AI loops inside a run cost $0 extra",
        "Unlimited users & unlimited active workflows",
        "Managed hosting, backups & instant updates",
      ],
      cons: [
        "More technical learning curve than Zapier",
        "Higher base floor (~$22/mo) for tiny volumes",
      ],
    },
    {
      id: "zapier",
      name: "Zapier",
      planName: zapierResolved.plan,
      billingMetricLabel: "1 task per action step (triggers & filters free)",
      unitsConsumed: zapierTasks,
      unitName: "tasks/mo",
      monthlyCost: zapierResolved.cost,
      annualCost: Math.round(zapierResolved.cost * 12),
      baseSoftwareCost: zapierResolved.cost,
      maintenanceCost: 0,
      isRecommended: false,
      bestFor: "Non-technical teams needing 7,000+ niche apps",
      pros: [
        "Largest native app ecosystem (7,000+ tools)",
        "Fastest 2-minute setup for beginners",
        "Filters, Paths, and Formatters don't burn tasks",
      ],
      cons: [
        "Most expensive per task at scale",
        "Costs skyrocket on multi-step AI workflows",
      ],
    },
  ];

  // Mark cheapest option as recommended
  let cheapest = rawResults[0];
  for (const item of rawResults) {
    if (item.monthlyCost < cheapest.monthlyCost) {
      cheapest = item;
    }
  }
  cheapest.isRecommended = true;

  const zapierCost = rawResults.find((r) => r.id === "zapier")!;
  const monthlySavingsVsZapier = Math.max(
    0,
    Math.round((zapierCost.monthlyCost - cheapest.monthlyCost) * 100) / 100
  );
  const annualSavingsVsZapier = Math.max(0, Math.round(monthlySavingsVsZapier * 12));

  return {
    results: rawResults,
    cheapest,
    zapierCost,
    annualSavingsVsZapier,
    monthlySavingsVsZapier,
  };
}

/* ============================================================================
 * CALCULATOR 2: AI VOICE & VIDEO PRODUCTION COST (ElevenLabs vs Fliki vs Human)
 * ============================================================================ */

export type MediaFormat = "youtube" | "shorts" | "podcast" | "course";

export interface VoiceVideoInput {
  videosPerMonth: number;
  avgMinutesPerVideo: number;
  format: MediaFormat;
  billing: BillingCycle;
  retakeMultiplier: number; // e.g. 1.35 means 35% extra credits for retakes/regens
}

export interface MediaOptionResult {
  id: AffiliateKey | "human";
  name: string;
  planName: string;
  monthlyCost: number;
  annualCost: number;
  costPerFinishedMin: number;
  includedCapacity: string;
  isRecommended: boolean;
  bestFor: string;
  notes: string;
}

export interface VoiceVideoOutput {
  finishedMinutesPerMonth: number;
  billableMinutesPerMonth: number;
  estimatedCharactersPerMonth: number;
  options: MediaOptionResult[];
  monthlySavingsVsHuman: number;
  annualSavingsVsHuman: number;
}

const ELEVENLABS_TIERS = [
  { chars: 30000, monthly: 6, plan: "Starter (30K credits)" },
  { chars: 121000, monthly: 22, plan: "Creator (121K credits)" },
  { chars: 600000, monthly: 99, plan: "Pro (600K credits)" },
  { chars: 1800000, monthly: 299, plan: "Scale (1.8M credits)" },
  { chars: 6000000, monthly: 990, plan: "Business (6M credits)" },
];

const FLIKI_TIERS = [
  { credits: 180, monthly: 28, plan: "Standard (180 credits)" },
  { credits: 600, monthly: 88, plan: "Premium (600 credits)" },
  { credits: 1800, monthly: 249, plan: "Team / High-Volume (Est.)" },
];

export function calculateVoiceVideoCosts(input: VoiceVideoInput): VoiceVideoOutput {
  const { videosPerMonth, avgMinutesPerVideo, format, billing, retakeMultiplier } = input;

  const finishedMinutesPerMonth = Math.max(1, videosPerMonth * avgMinutesPerVideo);
  const billableMinutesPerMonth = Math.ceil(finishedMinutesPerMonth * retakeMultiplier);
  // Standard spoken English is ~150 words/min (~950-1000 characters/min)
  const estimatedCharactersPerMonth = billableMinutesPerMonth * 1000;

  const annualFactor = billing === "annual" ? 10 / 12 : 1; // ~2 months free on annual

  // Resolve ElevenLabs
  let elTier = ELEVENLABS_TIERS[ELEVENLABS_TIERS.length - 1];
  for (const tier of ELEVENLABS_TIERS) {
    if (estimatedCharactersPerMonth <= tier.chars) {
      elTier = tier;
      break;
    }
  }
  const elExtraPacks =
    estimatedCharactersPerMonth > 6000000
      ? Math.ceil((estimatedCharactersPerMonth - 6000000) / 1000000) * 165
      : 0;
  const elMonthly = Math.round((elTier.monthly + elExtraPacks) * annualFactor * 100) / 100;

  // Resolve Fliki (1 credit ≈ 1 min standard stock video; AI video/avatars use ~1.5x credits)
  const flikiCreditsNeeded = Math.ceil(
    billableMinutesPerMonth * (format === "shorts" ? 1.5 : 1.15)
  );
  let flikiTier = FLIKI_TIERS[FLIKI_TIERS.length - 1];
  for (const tier of FLIKI_TIERS) {
    if (flikiCreditsNeeded <= tier.credits) {
      flikiTier = tier;
      break;
    }
  }
  const flikiExtra =
    flikiCreditsNeeded > 1800 ? Math.ceil((flikiCreditsNeeded - 1800) / 600) * 85 : 0;
  const flikiMonthly = Math.round((flikiTier.monthly + flikiExtra) * annualFactor * 100) / 100;

  // Human freelancer benchmark (voiceover + basic editing)
  const humanRatePerMin =
    format === "podcast" ? 12 : format === "course" ? 22 : format === "shorts" ? 30 : 25;
  const humanMonthly = Math.round(finishedMinutesPerMonth * humanRatePerMin);

  const recommendFliki = format === "shorts" || format === "youtube";

  const options: MediaOptionResult[] = [
    {
      id: "elevenlabs",
      name: "ElevenLabs",
      planName: elTier.plan,
      monthlyCost: elMonthly,
      annualCost: Math.round(elMonthly * 12),
      costPerFinishedMin: Math.round((elMonthly / finishedMinutesPerMonth) * 100) / 100,
      includedCapacity: `~${Math.round(elTier.chars / 1000).toLocaleString()} mins/mo commercial audio`,
      isRecommended: !recommendFliki || elMonthly <= flikiMonthly,
      bestFor: "Audiobooks, podcasts, custom voice cloning & studio-grade narration",
      notes: "Audio-only (pair with CapCut/Premiere/n8n for video assembly). Commercial rights included on Starter+.",
    },
    {
      id: "fliki",
      name: "Fliki",
      planName: flikiTier.plan,
      monthlyCost: flikiMonthly,
      annualCost: Math.round(flikiMonthly * 12),
      costPerFinishedMin: Math.round((flikiMonthly / finishedMinutesPerMonth) * 100) / 100,
      includedCapacity: `${flikiTier.credits.toLocaleString()} credits/mo (1080p video + voice)`,
      isRecommended: recommendFliki && flikiMonthly < elMonthly,
      bestFor: "All-in-one faceless YouTube, TikTok/Reels & explainer videos",
      notes: "Includes AI voiceover + auto-matched stock clips, captions, and AI video scenes in one tool.",
    },
    {
      id: "human",
      name: "Freelance Voice + Editor Benchmark",
      planName: `~$${humanRatePerMin}/finished min (Upwork/Fiverr avg)`,
      monthlyCost: humanMonthly,
      annualCost: Math.round(humanMonthly * 12),
      costPerFinishedMin: humanRatePerMin,
      includedCapacity: `${finishedMinutesPerMonth} finished mins/mo`,
      isRecommended: false,
      bestFor: "Flagship brand films & bespoke human-acted commercials",
      notes: "Benchmark assumes mid-tier freelance voiceover + basic video assembly.",
    },
  ];

  const cheapestAi = Math.min(elMonthly, flikiMonthly);
  const monthlySavingsVsHuman = Math.max(0, Math.round(humanMonthly - cheapestAi));

  return {
    finishedMinutesPerMonth,
    billableMinutesPerMonth,
    estimatedCharactersPerMonth,
    options,
    monthlySavingsVsHuman,
    annualSavingsVsHuman: monthlySavingsVsHuman * 12,
  };
}

/* ============================================================================
 * CALCULATOR 3: WORKFLOW AUTOMATION ROI ESTIMATOR
 * ============================================================================ */

export interface RoiInput {
  teamSize: number;
  repetitiveHoursPerWeekPerPerson: number;
  hourlyLaborRate: number;
  automationCoveragePct: number;
  monthlyToolBudget: number;
  setupHoursOneTime: number;
}

export interface RoiOutput {
  hoursSavedPerMonth: number;
  hoursSavedPerYear: number;
  grossMonthlyValue: number;
  netMonthlySavings: number;
  netAnnualSavings: number;
  firstYearRoiPct: number;
  paybackDays: number;
}

export function calculateAutomationRoi(input: RoiInput): RoiOutput {
  const {
    teamSize,
    repetitiveHoursPerWeekPerPerson,
    hourlyLaborRate,
    automationCoveragePct,
    monthlyToolBudget,
    setupHoursOneTime,
  } = input;

  const hoursSavedPerMonth =
    Math.round(
      teamSize * repetitiveHoursPerWeekPerPerson * 4.33 * (automationCoveragePct / 100) * 10
    ) / 10;
  const hoursSavedPerYear = Math.round(hoursSavedPerMonth * 12);

  const grossMonthlyValue = Math.round(hoursSavedPerMonth * hourlyLaborRate);
  const netMonthlySavings = Math.round(grossMonthlyValue - monthlyToolBudget);
  const setupCost = setupHoursOneTime * hourlyLaborRate;
  const totalFirstYearCost = monthlyToolBudget * 12 + setupCost;
  const netAnnualSavings = Math.round(grossMonthlyValue * 12 - totalFirstYearCost);

  const firstYearRoiPct =
    totalFirstYearCost > 0 ? Math.round((netAnnualSavings / totalFirstYearCost) * 100) : 0;

  const dailyNetValue = netMonthlySavings / 30;
  const paybackDays =
    dailyNetValue > 0 ? Math.max(1, Math.ceil(setupCost / dailyNetValue)) : 999;

  return {
    hoursSavedPerMonth,
    hoursSavedPerYear,
    grossMonthlyValue,
    netMonthlySavings,
    netAnnualSavings,
    firstYearRoiPct,
    paybackDays,
  };
}

/* ============================================================================
 * CALCULATOR 4: LLM API COST CALCULATOR (OpenAI vs Claude vs Gemini vs DeepSeek)
 * ============================================================================ */

export type LlmProvider = "OpenAI" | "Anthropic" | "Google" | "DeepSeek";
export type LlmTier = "Flagship" | "Production" | "Economy";

export interface LlmModelSpec {
  id: string;
  name: string;
  provider: LlmProvider;
  tier: LlmTier;
  inputPer1M: number;
  cachedInputPer1M: number;
  outputPer1M: number;
  supportsBatch: boolean;
  bestFor: string;
}

export const LLM_MODELS: LlmModelSpec[] = [
  {
    id: "gpt-6.2-astra",
    name: "GPT-6.2 Astra",
    provider: "OpenAI",
    tier: "Flagship",
    inputPer1M: 8.0,
    cachedInputPer1M: 0.4,
    outputPer1M: 40.0,
    supportsBatch: true,
    bestFor: "Hardest reasoning & frontier architecture",
  },
  {
    id: "claude-fable-5.2",
    name: "Claude Fable 5.2",
    provider: "Anthropic",
    tier: "Flagship",
    inputPer1M: 8.0,
    cachedInputPer1M: 0.2,
    outputPer1M: 40.0,
    supportsBatch: true,
    bestFor: "Deep autonomous reasoning & research",
  },
  {
    id: "claude-opus-5.5",
    name: "Claude Opus 5.5",
    provider: "Anthropic",
    tier: "Flagship",
    inputPer1M: 4.0,
    cachedInputPer1M: 0.2,
    outputPer1M: 20.0,
    supportsBatch: true,
    bestFor: "Complex coding & nuanced long-form synthesis",
  },
  {
    id: "gemini-4-carbon",
    name: "Gemini 4 Carbon",
    provider: "Google",
    tier: "Flagship",
    inputPer1M: 4.0,
    cachedInputPer1M: 0.2,
    outputPer1M: 20.0,
    supportsBatch: true,
    bestFor: "Multimodal reasoning & large-context analysis",
  },
  {
    id: "gemini-4-neon",
    name: "Gemini 4 Neon",
    provider: "Google",
    tier: "Production",
    inputPer1M: 3.0,
    cachedInputPer1M: 0.15,
    outputPer1M: 15.0,
    supportsBatch: true,
    bestFor: "Balanced agentic workflows & tool use",
  },
  {
    id: "gpt-6.2-sol",
    name: "GPT-6.2 Sol",
    provider: "OpenAI",
    tier: "Production",
    inputPer1M: 2.0,
    cachedInputPer1M: 0.1,
    outputPer1M: 10.0,
    supportsBatch: true,
    bestFor: "Everyday SaaS features & structured JSON",
  },
  {
    id: "claude-sonnet-5.5",
    name: "Claude Sonnet 5.5",
    provider: "Anthropic",
    tier: "Production",
    inputPer1M: 2.0,
    cachedInputPer1M: 0.1,
    outputPer1M: 10.0,
    supportsBatch: true,
    bestFor: "Production coding, agents & crisp writing",
  },
  {
    id: "gemini-4-hydrogen",
    name: "Gemini 4 Hydrogen",
    provider: "Google",
    tier: "Production",
    inputPer1M: 1.5,
    cachedInputPer1M: 0.075,
    outputPer1M: 7.5,
    supportsBatch: true,
    bestFor: "Fast multimodal pipelines & low-latency chat",
  },
  {
    id: "deepseek-v4-pro",
    name: "DeepSeek V4 Pro",
    provider: "DeepSeek",
    tier: "Production",
    inputPer1M: 1.0,
    cachedInputPer1M: 0.04,
    outputPer1M: 2.5,
    supportsBatch: false,
    bestFor: "Budget-friendly reasoning & high-volume extraction",
  },
  {
    id: "gemini-3.5-flash-lite",
    name: "Gemini 3.5 Flash-Lite",
    provider: "Google",
    tier: "Economy",
    inputPer1M: 0.3,
    cachedInputPer1M: 0.03,
    outputPer1M: 2.5,
    supportsBatch: true,
    bestFor: "High-speed classification & lightweight RAG",
  },
  {
    id: "deepseek-v4.1-flash",
    name: "DeepSeek V4.1 Flash",
    provider: "DeepSeek",
    tier: "Economy",
    inputPer1M: 0.15,
    cachedInputPer1M: 0.01,
    outputPer1M: 0.5,
    supportsBatch: false,
    bestFor: "Ultra-cheap background tagging & scraping",
  },
  {
    id: "gpt-6-luna",
    name: "GPT-6 Luna",
    provider: "OpenAI",
    tier: "Economy",
    inputPer1M: 0.1,
    cachedInputPer1M: 0.01,
    outputPer1M: 0.5,
    supportsBatch: true,
    bestFor: "Massive-scale routing, triage & simple extraction",
  },
  {
    id: "claude-haiku-5.5",
    name: "Claude Haiku 5.5",
    provider: "Anthropic",
    tier: "Economy",
    inputPer1M: 0.1,
    cachedInputPer1M: 0.01,
    outputPer1M: 0.5,
    supportsBatch: true,
    bestFor: "Instant sub-second support bots & guardrails",
  },
];

export interface LlmApiInput {
  requestsPerMonth: number;
  avgInputTokens: number;
  avgOutputTokens: number;
  cacheHitPct: number; // 0 to 90
  useBatchApi: boolean;
  tierFilter: "All" | LlmTier;
}

export interface LlmModelCostResult {
  model: LlmModelSpec;
  monthlyInputCost: number;
  monthlyOutputCost: number;
  monthlyTotal: number;
  annualTotal: number;
  costPer1kRequests: number;
  savingsFromCaching: number;
}

export interface LlmApiOutput {
  totalInputTokensMillions: number;
  totalOutputTokensMillions: number;
  results: LlmModelCostResult[];
  cheapest: LlmModelCostResult;
  mostExpensive: LlmModelCostResult;
}

export function calculateLlmApiCosts(input: LlmApiInput): LlmApiOutput {
  const {
    requestsPerMonth,
    avgInputTokens,
    avgOutputTokens,
    cacheHitPct,
    useBatchApi,
    tierFilter,
  } = input;

  const totalInputMillions = (requestsPerMonth * avgInputTokens) / 1_000_000;
  const totalOutputMillions = (requestsPerMonth * avgOutputTokens) / 1_000_000;
  const cachedRatio = Math.max(0, Math.min(0.95, cacheHitPct / 100));
  const uncachedRatio = 1 - cachedRatio;

  const filteredModels =
    tierFilter === "All"
      ? LLM_MODELS
      : LLM_MODELS.filter((m) => m.tier === tierFilter);

  const results: LlmModelCostResult[] = filteredModels
    .map((model) => {
      const batchMultiplier = useBatchApi && model.supportsBatch ? 0.5 : 1;

      const uncachedInputCost =
        totalInputMillions * uncachedRatio * model.inputPer1M * batchMultiplier;
      const cachedInputCost =
        totalInputMillions * cachedRatio * model.cachedInputPer1M * batchMultiplier;
      const monthlyInputCost = uncachedInputCost + cachedInputCost;
      const monthlyOutputCost =
        totalOutputMillions * model.outputPer1M * batchMultiplier;

      const noCacheInputCost =
        totalInputMillions * model.inputPer1M * batchMultiplier;
      const savingsFromCaching = Math.max(0, noCacheInputCost - monthlyInputCost);

      const monthlyTotal = monthlyInputCost + monthlyOutputCost;
      const annualTotal = monthlyTotal * 12;
      const costPer1kRequests =
        requestsPerMonth > 0 ? (monthlyTotal / requestsPerMonth) * 1000 : 0;

      return {
        model,
        monthlyInputCost: Math.round(monthlyInputCost * 100) / 100,
        monthlyOutputCost: Math.round(monthlyOutputCost * 100) / 100,
        monthlyTotal: Math.round(monthlyTotal * 100) / 100,
        annualTotal: Math.round(annualTotal * 100) / 100,
        costPer1kRequests: Math.round(costPer1kRequests * 1000) / 1000,
        savingsFromCaching: Math.round(savingsFromCaching * 100) / 100,
      };
    })
    .sort((a, b) => a.monthlyTotal - b.monthlyTotal);

  return {
    totalInputTokensMillions: Math.round(totalInputMillions * 100) / 100,
    totalOutputTokensMillions: Math.round(totalOutputMillions * 100) / 100,
    results,
    cheapest: results[0],
    mostExpensive: results[results.length - 1],
  };
}

