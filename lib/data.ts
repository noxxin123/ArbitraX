// Centralized realistic mock data for the ArbitraX operator console.
// All figures are illustrative paper-trading / public-market-data values.

export type Trend = "up" | "down" | "flat"

export interface Asset {
  symbol: string
  name: string
  pair: string
  refPrice: number
}

export const ASSETS: Asset[] = [
  { symbol: "BTC", name: "Bitcoin", pair: "BTC-USD", refPrice: 104391.8 },
  { symbol: "ETH", name: "Ethereum", pair: "ETH-USD", refPrice: 5491.18 },
  { symbol: "SOL", name: "Solana", pair: "SOL-USDT", refPrice: 165.06 },
  { symbol: "SUI", name: "Sui", pair: "SUI-USDT", refPrice: 4.182 },
  { symbol: "XRP", name: "XRP", pair: "XRP-USD", refPrice: 2.514 },
  { symbol: "AVAX", name: "Avalanche", pair: "AVAX-USDT", refPrice: 41.27 },
  { symbol: "HYPE", name: "Hyperliquid", pair: "HYPE-USDT", refPrice: 38.94 },
]

export interface Kpi {
  label: string
  value: string
  delta: string
  trend: Trend
  hint: string
}

export const KPIS: Kpi[] = [
  {
    label: "Live spread windows",
    value: "1,284",
    delta: "+6.2%",
    trend: "up",
    hint: "Cross-venue windows surviving fee & slippage filters",
  },
  {
    label: "Median net edge",
    value: "0.21%",
    delta: "+3 bps",
    trend: "up",
    hint: "Median modeled edge after execution assumptions",
  },
  {
    label: "Dual-leg confidence",
    value: "93.8%",
    delta: "+0.4%",
    trend: "up",
    hint: "Probability both legs clear together",
  },
  {
    label: "Venue sync",
    value: "99.2%",
    delta: "-0.1%",
    trend: "down",
    hint: "Feed alignment across active venues",
  },
]

export type OppStatus = "Armed" | "Watch" | "Closed"

export interface Opportunity {
  symbol: string
  pair: string
  route: string
  buyVenue: string
  sellVenue: string
  gross: number
  net: number
  window: string
  depth: string
  confidence: number
  status: OppStatus
}

export const OPPORTUNITIES: Opportunity[] = [
  { symbol: "SOL", pair: "SOL-USDT", route: "Coinbase → Bybit", buyVenue: "Coinbase", sellVenue: "Bybit", gross: 0.52, net: 0.29, window: "2.4s", depth: "$182k", confidence: 95, status: "Armed" },
  { symbol: "ETH", pair: "ETH-USD", route: "Coinbase → Kraken", buyVenue: "Coinbase", sellVenue: "Kraken", gross: 0.22, net: 0.13, window: "1.9s", depth: "$640k", confidence: 94, status: "Armed" },
  { symbol: "BTC", pair: "BTC-USD", route: "Coinbase → Kraken", buyVenue: "Coinbase", sellVenue: "Kraken", gross: 0.16, net: 0.09, window: "2.8s", depth: "$1.2M", confidence: 92, status: "Armed" },
  { symbol: "HYPE", pair: "HYPE-USDT", route: "Bybit → OKX", buyVenue: "Bybit", sellVenue: "OKX", gross: 0.84, net: 0.41, window: "1.2s", depth: "$74k", confidence: 88, status: "Watch" },
  { symbol: "SUI", pair: "SUI-USDT", route: "OKX → Bybit", buyVenue: "OKX", sellVenue: "Bybit", gross: 0.61, net: 0.24, window: "1.6s", depth: "$96k", confidence: 86, status: "Watch" },
  { symbol: "AVAX", pair: "AVAX-USDT", route: "Kraken → Bybit", buyVenue: "Kraken", sellVenue: "Bybit", gross: 0.38, net: 0.15, window: "2.1s", depth: "$118k", confidence: 83, status: "Watch" },
  { symbol: "XRP", pair: "XRP-USD", route: "Coinbase → Bybit", buyVenue: "Coinbase", sellVenue: "Bybit", gross: 0.27, net: 0.06, window: "3.1s", depth: "$210k", confidence: 71, status: "Closed" },
]

export type VenueHealth = "Healthy" | "Degraded" | "Offline"
export type VenueRole = "Primary" | "Maker" | "Taker" | "Reference"

export interface Venue {
  name: string
  desc: string
  health: VenueHealth
  latency: number
  uptime: number
  role: VenueRole
  feed: string
  quality: number
  mode: string
}

export const VENUES: Venue[] = [
  { name: "Coinbase", desc: "Spot · Level 2 + WebSocket", health: "Healthy", latency: 24, uptime: 99.98, role: "Primary", feed: "Live public", quality: 96, mode: "Anchor USD venue" },
  { name: "Kraken", desc: "Spot · REST + WebSocket", health: "Healthy", latency: 41, uptime: 99.95, role: "Maker", feed: "Live public", quality: 93, mode: "Best bid leads BTC" },
  { name: "Bybit", desc: "Advanced Trade spot depth", health: "Healthy", latency: 33, uptime: 99.91, role: "Taker", feed: "Testnet", quality: 90, mode: "Fast quote bursts" },
  { name: "OKX", desc: "Spot · unified account", health: "Degraded", latency: 68, uptime: 99.42, role: "Reference", feed: "Live public", quality: 78, mode: "Intermittent lag" },
  { name: "Binance", desc: "Spot · combined streams", health: "Healthy", latency: 29, uptime: 99.97, role: "Reference", feed: "Docs ready", quality: 94, mode: "Pending key setup" },
]

// Per-venue price board for the opportunities surface.
export interface PriceRow {
  symbol: string
  pair: string
  coinbase: number
  kraken: number
  bybit: number
  okx: number
  bestRoute: string
  gross: number
  net: number
}

export const PRICE_BOARD: PriceRow[] = [
  { symbol: "BTC", pair: "BTC-USD", coinbase: 104282.4, kraken: 104449.1, bybit: 104391.8, okx: 104358.2, bestRoute: "Coinbase → Kraken", gross: 0.16, net: 0.09 },
  { symbol: "ETH", pair: "ETH-USD", coinbase: 5486.32, kraken: 5498.2, bybit: 5491.18, okx: 5489.05, bestRoute: "Coinbase → Kraken", gross: 0.22, net: 0.13 },
  { symbol: "SOL", pair: "SOL-USDT", coinbase: 164.21, kraken: 164.84, bybit: 165.06, okx: 164.62, bestRoute: "Coinbase → Bybit", gross: 0.52, net: 0.29 },
  { symbol: "SUI", pair: "SUI-USDT", coinbase: 4.171, kraken: 4.178, bybit: 4.196, okx: 4.196, bestRoute: "OKX → Bybit", gross: 0.61, net: 0.24 },
  { symbol: "XRP", pair: "XRP-USD", coinbase: 2.508, kraken: 2.513, bybit: 2.515, okx: 2.511, bestRoute: "Coinbase → Bybit", gross: 0.27, net: 0.06 },
  { symbol: "AVAX", pair: "AVAX-USDT", coinbase: 41.18, kraken: 41.11, bybit: 41.27, okx: 41.21, bestRoute: "Kraken → Bybit", gross: 0.38, net: 0.15 },
  { symbol: "HYPE", pair: "HYPE-USDT", coinbase: 38.71, kraken: 38.79, bybit: 38.72, okx: 38.94, bestRoute: "Bybit → OKX", gross: 0.84, net: 0.41 },
]

// Spread compression chart series (illustrative, 1D).
export interface SpreadPoint {
  t: string
  edge: number
  windows: number
}

export const SPREAD_SERIES: SpreadPoint[] = [
  { t: "00:00", edge: 0.14, windows: 940 },
  { t: "03:00", edge: 0.17, windows: 1020 },
  { t: "06:00", edge: 0.13, windows: 880 },
  { t: "09:00", edge: 0.21, windows: 1180 },
  { t: "12:00", edge: 0.26, windows: 1320 },
  { t: "15:00", edge: 0.19, windows: 1090 },
  { t: "18:00", edge: 0.24, windows: 1260 },
  { t: "21:00", edge: 0.21, windows: 1284 },
]

export type PlanTier = "Observer" | "Operator" | "Desk"

export interface Plan {
  tier: PlanTier
  price: string
  cadence: string
  tagline: string
  highlighted: boolean
  cta: string
  features: string[]
}

export const PLANS: Plan[] = [
  {
    tier: "Observer",
    price: "$0",
    cadence: "paper mode",
    tagline: "Validate signal quality on public market data with zero capital at risk.",
    highlighted: false,
    cta: "Start in paper mode",
    features: [
      "Full public market data feeds",
      "Live spread board, all 7 assets",
      "Paper-trade simulation engine",
      "Single operator seat",
      "7-day audit retention",
    ],
  },
  {
    tier: "Operator",
    price: "$1,800",
    cadence: "per month",
    tagline: "Prop-capital workflows with authenticated venue routing and governance.",
    highlighted: true,
    cta: "Talk to sales",
    features: [
      "Everything in Observer",
      "Authenticated venue connectors",
      "Capital deployment workflows",
      "Inventory & rebalancing engine",
      "Up to 5 operator seats",
      "Role-based approvals & 1-year audit",
    ],
  },
  {
    tier: "Desk",
    price: "Custom",
    cadence: "annual",
    tagline: "Dedicated infrastructure and institutional onboarding for trading desks.",
    highlighted: false,
    cta: "Request institutional setup",
    features: [
      "Everything in Operator",
      "Dedicated low-latency infrastructure",
      "Custom venue & OTC connectivity",
      "Co-managed risk configuration",
      "Unlimited seats & SSO",
      "Dedicated solutions engineer",
    ],
  },
]

export type AuditSeverity = "info" | "success" | "warning" | "critical"

export interface AuditEntry {
  id: string
  time: string
  date: string
  actor: string
  category: string
  event: string
  detail: string
  severity: AuditSeverity
}

export const AUDIT_LOG: AuditEntry[] = [
  { id: "EVT-9F21", time: "22:49:06", date: "Today", actor: "engine", category: "Execution", event: "BTC spread window armed", detail: "Coinbase ask & Kraken bid cleared the +0.09% net-edge floor and entered simulation.", severity: "success" },
  { id: "EVT-9F18", time: "22:41:52", date: "Today", actor: "a.mercer", category: "Governance", event: "Net-edge floor raised", detail: "Operator raised global net-edge floor from 0.06% to 0.08% for SOL & HYPE routes.", severity: "warning" },
  { id: "EVT-9F12", time: "22:31:10", date: "Today", actor: "engine", category: "Inventory", event: "Rebalance suggested", detail: "Model flagged excess BTC inventory on Coinbase and proposed a passive rebalance.", severity: "info" },
  { id: "EVT-9F03", time: "22:12:44", date: "Today", actor: "feed-mon", category: "Feed Health", event: "OKX feed degraded", detail: "Quote latency exceeded 60ms threshold for 14s; venue down-weighted to Reference.", severity: "critical" },
  { id: "EVT-9EF7", time: "21:58:21", date: "Today", actor: "j.okafor", category: "Governance", event: "Connector approved", detail: "Kraken authenticated connector approved for paper account scope (read-only).", severity: "success" },
  { id: "EVT-9EE2", time: "21:40:08", date: "Today", actor: "engine", category: "Feed Health", event: "Re-sync completed", detail: "Level 2 snapshots realigned across Coinbase & Kraken after a brief lag spike.", severity: "info" },
  { id: "EVT-9ED5", time: "20:22:33", date: "Today", actor: "a.mercer", category: "Risk", event: "Per-venue cap set", detail: "Maximum simulated notional per venue set to $250k pending capital phase.", severity: "warning" },
]

export interface SignalTicker {
  text: string
  hot: boolean
}

export const SIGNAL_TICKER: SignalTicker[] = [
  { text: "BTC · Coinbase ↔ Kraken +0.16%", hot: true },
  { text: "SOL · Coinbase ↔ Bybit +0.29%", hot: false },
  { text: "ETH · Coinbase ↔ Kraken +0.22%", hot: false },
  { text: "HYPE · Bybit ↔ OKX +0.41%", hot: true },
  { text: "Median compression 1.9s", hot: false },
  { text: "Venue sync 99.2%", hot: false },
  { text: "SUI · OKX ↔ Bybit +0.24%", hot: false },
]

export const NAV_ITEMS = [
  { id: "overview", label: "Overview" },
  { id: "opportunities", label: "Opportunities" },
  { id: "venues", label: "Venues" },
  { id: "pricing", label: "Pricing" },
  { id: "wallet", label: "Wallet Connect" },
  { id: "audit", label: "Audit Log" },
] as const

export type SectionId = (typeof NAV_ITEMS)[number]["id"]

export function formatPrice(n: number): string {
  if (n >= 1000) return n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  if (n >= 1) return n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 3 })
  return n.toLocaleString("en-US", { minimumFractionDigits: 3, maximumFractionDigits: 4 })
}
