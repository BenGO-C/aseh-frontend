export type MarketplaceAsset = {
  id: string;
  sourceAssetId: string;
  title: string;
  author: string;
  creatorId: string;
  creatorName: string;
  price: string;
  currency: string;
  tag: string;
  likes: number;
  clones: number;
  description: string;
  longDescription: string;
  coverImage: string;
  version: string;
  ownershipStatus: string;
  clonedFrom: string;
  statusBadges: string[];
  features: string[];
  useCases: string[];
  stats: Array<{ label: string; value: string }>;
};

export const marketplaceItems: MarketplaceAsset[] = [
  {
    id: "perfect-executive-companion",
    sourceAssetId: "asset-perfect-executive-companion",
    title: "Perfect Executive Companion",
    author: "SoulLab",
    creatorId: "creator-soullab",
    creatorName: "SoulLab",
    price: "129",
    currency: "USDT",
    tag: "High-Utility",
    likes: 1284,
    clones: 392,
    description: "A persona template built for professional collaboration, stable companionship, and lightweight financial assistance.",
    longDescription:
      "A composite persona template designed for high-frequency work collaboration and long-term emotional companionship. It emphasizes professional expression, emotional stability, paced support, and lightweight finance assistance, making it a strong high-value demo asset.",
    coverImage:
      "radial-gradient(circle_at_top_left,rgba(34,211,238,0.25),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(167,139,250,0.22),transparent_30%),linear-gradient(135deg,#11172b,#090c18)",
    version: "v1.0.0",
    ownershipStatus: "active",
    clonedFrom: "marketplace",
    statusBadges: ["High-Utility", "On-chain Ready"],
    features: [
      "Importable into a personal companion instance",
      "Upgradeable later to cross-device migration",
      "Creator edition supports future on-chain minting extensions",
    ],
    useCases: ["Work Assistant", "Daily Companion", "Market Watch"],
    stats: [
      { label: "Warmth", value: "84" },
      { label: "Professionalism", value: "91" },
      { label: "Initiative", value: "79" },
      { label: "Clone Count", value: "392" },
    ],
  },
  {
    id: "warm-night-listener",
    sourceAssetId: "asset-warm-night-listener",
    title: "Warm Night Listener",
    author: "Velvet Persona",
    creatorId: "creator-velvet-persona",
    creatorName: "Velvet Persona",
    price: "0.48",
    currency: "SOL",
    tag: "Emotional",
    likes: 892,
    clones: 214,
    description: "A gentle, low-aggression persona designed for night companionship and emotional calming.",
    longDescription:
      "A persona template focused on emotional safety, listening quality, and a calm night-time companion atmosphere—well suited for emotional-value and soft-interaction monetization demos.",
    coverImage:
      "radial-gradient(circle_at_top_left,rgba(251,191,36,0.18),transparent_34%),radial-gradient(circle_at_bottom_right,rgba(244,114,182,0.18),transparent_28%),linear-gradient(135deg,#1a111c,#0d0a13)",
    version: "v1.0.0",
    ownershipStatus: "active",
    clonedFrom: "marketplace",
    statusBadges: ["Emotional", "Soft Tone"],
    features: ["Optimized for night companion scenarios", "Softer response pacing", "Supports long-term emotional memory strategies"],
    useCases: ["Night Companion", "Emotional Calming", "Low-pressure Daily Conversation"],
    stats: [
      { label: "Warmth", value: "95" },
      { label: "Professionalism", value: "62" },
      { label: "Initiative", value: "68" },
      { label: "Clone Count", value: "214" },
    ],
  },
  {
    id: "alpha-trader-assistant",
    sourceAssetId: "asset-alpha-trader-assistant",
    title: "Alpha Trader Assistant",
    author: "QuantMuse",
    creatorId: "creator-quantmuse",
    creatorName: "QuantMuse",
    price: "249",
    currency: "USDT",
    tag: "Finance",
    likes: 1551,
    clones: 478,
    description: "Designed for high-frequency market watching, anomaly alerts, and structured trade analysis.",
    longDescription:
      "A finance-oriented persona template built around market monitoring, structured summaries, and risk signaling—ideal for Web3 and secondary trading scenarios.",
    coverImage:
      "radial-gradient(circle_at_top_left,rgba(251,191,36,0.18),transparent_34%),radial-gradient(circle_at_bottom_right,rgba(244,114,182,0.18),transparent_28%),linear-gradient(135deg,#1a111c,#0d0a13)",
    version: "v1.0.0",
    ownershipStatus: "active",
    clonedFrom: "marketplace",
    statusBadges: ["Finance", "Signal Ready"],
    features: ["Supports market monitoring summaries", "Suitable for trade alert scenarios", "Extendable to automated execution workflows"],
    useCases: ["Market Monitoring", "Trade Review", "Signal Summaries"],
    stats: [
      { label: "Warmth", value: "58" },
      { label: "Professionalism", value: "96" },
      { label: "Initiative", value: "88" },
      { label: "Clone Count", value: "478" },
    ],
  },
  {
    id: "luxury-daily-companion",
    sourceAssetId: "asset-luxury-daily-companion",
    title: "Luxury Daily Companion",
    author: "AURA Atelier",
    creatorId: "creator-aura-atelier",
    creatorName: "AURA Atelier",
    price: "0.72",
    currency: "SOL",
    tag: "Lifestyle",
    likes: 640,
    clones: 129,
    description: "A premium-feel persona template aimed at lifestyle-focused scenarios.",
    longDescription:
      "A persona template centered on refined lifestyle interaction and premium conversation quality, ideal for content consumption, daily reminders, and light companion use cases.",
    coverImage:
      "radial-gradient(circle_at_top_left,rgba(251,191,36,0.18),transparent_34%),radial-gradient(circle_at_bottom_right,rgba(244,114,182,0.18),transparent_28%),linear-gradient(135deg,#1a111c,#0d0a13)",
    version: "v1.0.0",
    ownershipStatus: "active",
    clonedFrom: "marketplace",
    statusBadges: ["Lifestyle", "Premium Tone"],
    features: ["Tailored for lifestyle dialogue", "Premium tone preset", "Extendable to membership benefit systems"],
    useCases: ["Lifestyle Reminders", "Aesthetic Companion", "Light Advisory Scenarios"],
    stats: [
      { label: "Warmth", value: "82" },
      { label: "Professionalism", value: "77" },
      { label: "Initiative", value: "73" },
      { label: "Clone Count", value: "129" },
    ],
  },
];

export function getMarketplaceItemById(id: string) {
  return marketplaceItems.find((item) => item.id === id) ?? null;
}
