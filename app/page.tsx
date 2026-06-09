"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Topbar } from "@/components/topbar"
import { SignalTicker } from "@/components/signal-ticker"
import { OverviewSection } from "@/components/sections/overview-section"
import { OpportunitiesSection } from "@/components/sections/opportunities-section"
import { VenuesSection } from "@/components/sections/venues-section"
import { PricingSection } from "@/components/sections/pricing-section"
import { WalletSection } from "@/components/sections/wallet-section"
import { AuditSection } from "@/components/sections/audit-section"
import type { SectionId } from "@/lib/data"

const META: Record<SectionId, { title: string; description: string }> = {
  overview: {
    title: "Operator Overview",
    description: "Cross-venue spread surveillance across 5 venues and 7 assets, modeled on public market data.",
  },
  opportunities: {
    title: "Spread Opportunities",
    description: "Per-venue quotes and the best modeled dual-leg route for each asset, net of fees and slippage.",
  },
  venues: {
    title: "Venue Connectivity",
    description: "Feed health, latency and routing roles across connected exchanges.",
  },
  pricing: {
    title: "Plans & Access",
    description: "Start in paper mode, then graduate to authenticated routing and capital workflows.",
  },
  wallet: {
    title: "Wallet & Connectors",
    description: "Link settlement and routing endpoints. All paper-mode connectors are strictly read-only.",
  },
  audit: {
    title: "Audit Log",
    description: "Immutable record of engine decisions, governance changes and feed events.",
  },
}

export default function Page() {
  const [active, setActive] = useState<SectionId>("overview")
  const [mobileOpen, setMobileOpen] = useState(false)

  function navigate(id: SectionId) {
    setActive(id)
    setMobileOpen(false)
  }

  const meta = META[active]

  return (
    <div className="relative flex min-h-screen">
      {/* Ambient hairline grid */}
      <div className="pointer-events-none fixed inset-0 hairline-grid opacity-[0.35]" aria-hidden />

      <Sidebar active={active} onNavigate={navigate} mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />

      <div className="relative flex min-w-0 flex-1 flex-col">
        <Topbar title={meta.title} description={meta.description} onMenu={() => setMobileOpen(true)} />

        <main className="flex flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
          <SignalTicker />

          {active === "overview" ? <OverviewSection /> : null}
          {active === "opportunities" ? <OpportunitiesSection /> : null}
          {active === "venues" ? <VenuesSection /> : null}
          {active === "pricing" ? <PricingSection /> : null}
          {active === "wallet" ? <WalletSection /> : null}
          {active === "audit" ? <AuditSection /> : null}

          <footer className="mt-4 border-t border-border pt-6 text-xs leading-relaxed text-faint">
            ArbitraX is an analytics console for modeled cross-exchange spreads. Figures are illustrative and assume
            documented fee and slippage parameters. Not investment advice.
          </footer>
        </main>
      </div>
    </div>
  )
}
