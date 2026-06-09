"use client"

import { NAV_ITEMS, type SectionId } from "@/lib/data"
import { Logo } from "@/components/logo"
import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  TrendingUp,
  Network,
  CreditCard,
  Wallet,
  ScrollText,
  X,
} from "lucide-react"

const ICONS: Record<SectionId, React.ElementType> = {
  overview: LayoutDashboard,
  opportunities: TrendingUp,
  venues: Network,
  pricing: CreditCard,
  wallet: Wallet,
  audit: ScrollText,
}

export function Sidebar({
  active,
  onNavigate,
  mobileOpen,
  onClose,
}: {
  active: SectionId
  onNavigate: (id: SectionId) => void
  mobileOpen: boolean
  onClose: () => void
}) {
  return (
    <>
      {/* Mobile backdrop */}
      {mobileOpen ? (
        <div
          className="fixed inset-0 z-40 bg-background/70 backdrop-blur-sm lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      ) : null}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-[270px] flex-col border-r border-border bg-surface/80 px-5 py-6 backdrop-blur-xl transition-transform duration-300",
          "lg:sticky lg:top-0 lg:z-0 lg:h-screen lg:translate-x-0",
          mobileOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-gold">
              <Logo className="h-9 w-9" />
            </span>
            <div className="leading-tight">
              <div className="font-display text-base font-semibold tracking-tight">
                ArbitraX
              </div>
              <div className="text-xs text-muted">Operator Console</div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full text-muted hover:text-foreground lg:hidden"
            aria-label="Close navigation"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="mt-8 flex flex-col gap-1">
          <span className="mb-2 px-2 text-[11px] font-medium uppercase tracking-[0.16em] text-faint">
            Console
          </span>
          {NAV_ITEMS.map((item) => {
            const Icon = ICONS[item.id]
            const isActive = active === item.id
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={cn(
                  "flex min-h-[44px] items-center gap-3 rounded-xl px-3 text-sm transition-colors",
                  isActive
                    ? "bg-gold/10 text-gold"
                    : "text-muted hover:bg-surface-2 hover:text-foreground",
                )}
                aria-current={isActive ? "page" : undefined}
              >
                <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
                {item.label}
              </button>
            )
          })}
        </nav>

        <div className="mt-auto space-y-3 pt-6">
          <div className="rounded-xl border border-border bg-surface-2 p-3.5">
            <div className="mb-1 text-[11px] font-medium uppercase tracking-[0.14em] text-faint">
              Mode
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 animate-pulse-dot rounded-full bg-positive" />
              <span className="text-sm font-medium text-foreground">
                Paper trading
              </span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-muted">
              Public market data first. No capital at risk. Authenticated
              routing unlocks in the capital phase.
            </p>
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-border bg-surface-2 px-3.5 py-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gold/15 text-xs font-semibold text-gold">
              AM
            </div>
            <div className="min-w-0 leading-tight">
              <div className="truncate text-sm font-medium text-foreground">
                A. Mercer
              </div>
              <div className="truncate text-xs text-muted">Lead Operator</div>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}
