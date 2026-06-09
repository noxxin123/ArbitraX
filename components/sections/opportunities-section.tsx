"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { OPPORTUNITIES, PRICE_BOARD, formatPrice, type OppStatus } from "@/lib/data"

const STATUS_TONE: Record<OppStatus, "positive" | "gold" | "neutral"> = {
  Armed: "positive",
  Watch: "gold",
  Closed: "neutral",
}

const FILTERS = ["All", "Armed", "Watch", "Closed"] as const

export function OpportunitiesSection() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All")
  const rows = OPPORTUNITIES.filter((o) => filter === "All" || o.status === filter)

  return (
    <div className="flex flex-col gap-6">
      <Card className="overflow-hidden p-0">
        <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-4">
          <h2 className="font-display text-base font-semibold tracking-tight text-foreground">Live price board</h2>
          <span className="text-xs text-muted">7 assets · 4 venues</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-sm">
            <thead>
              <tr className="border-b border-border text-left text-[11px] uppercase tracking-[0.12em] text-faint">
                <th className="px-5 py-3 font-medium">Asset</th>
                <th className="px-5 py-3 text-right font-medium">Coinbase</th>
                <th className="px-5 py-3 text-right font-medium">Kraken</th>
                <th className="px-5 py-3 text-right font-medium">Bybit</th>
                <th className="px-5 py-3 text-right font-medium">OKX</th>
                <th className="px-5 py-3 font-medium">Best route</th>
                <th className="px-5 py-3 text-right font-medium">Net edge</th>
              </tr>
            </thead>
            <tbody>
              {PRICE_BOARD.map((r) => {
                const quotes = [r.coinbase, r.kraken, r.bybit, r.okx]
                const min = Math.min(...quotes)
                const max = Math.max(...quotes)
                return (
                  <tr key={r.symbol} className="border-b border-border/60 last:border-0 hover:bg-surface-2/60">
                    <td className="px-5 py-3">
                      <div className="flex flex-col">
                        <span className="font-medium text-foreground">{r.symbol}</span>
                        <span className="text-xs text-muted">{r.pair}</span>
                      </div>
                    </td>
                    {quotes.map((q, i) => (
                      <td
                        key={i}
                        className={`px-5 py-3 text-right tabular ${
                          q === min ? "text-positive" : q === max ? "text-negative" : "text-foreground/80"
                        }`}
                      >
                        {formatPrice(q)}
                      </td>
                    ))}
                    <td className="px-5 py-3 text-xs text-muted">{r.bestRoute}</td>
                    <td className="px-5 py-3 text-right tabular">
                      <span className={r.net >= 0.1 ? "text-positive" : "text-foreground/70"}>
                        +{r.net.toFixed(2)}%
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </Card>

      <Card className="overflow-hidden p-0">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4">
          <h2 className="font-display text-base font-semibold tracking-tight text-foreground">Routed windows</h2>
          <div className="flex items-center gap-1 rounded-full border border-border bg-surface-2 p-1">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`rounded-full px-3 py-1 text-xs transition-colors ${
                  filter === f ? "bg-gold text-background" : "text-muted hover:text-foreground"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-sm">
            <thead>
              <tr className="border-b border-border text-left text-[11px] uppercase tracking-[0.12em] text-faint">
                <th className="px-5 py-3 font-medium">Route</th>
                <th className="px-5 py-3 text-right font-medium">Gross</th>
                <th className="px-5 py-3 text-right font-medium">Net</th>
                <th className="px-5 py-3 text-right font-medium">Window</th>
                <th className="px-5 py-3 text-right font-medium">Depth</th>
                <th className="px-5 py-3 text-right font-medium">Confidence</th>
                <th className="px-5 py-3 text-right font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((o) => (
                <tr
                  key={o.symbol + o.route}
                  className="border-b border-border/60 last:border-0 hover:bg-surface-2/60"
                >
                  <td className="px-5 py-3">
                    <div className="flex flex-col">
                      <span className="font-medium text-foreground">
                        {o.symbol} · {o.route}
                      </span>
                      <span className="text-xs text-muted">{o.pair}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-right tabular text-foreground/70">+{o.gross.toFixed(2)}%</td>
                  <td className="px-5 py-3 text-right tabular text-positive">+{o.net.toFixed(2)}%</td>
                  <td className="px-5 py-3 text-right tabular text-foreground/80">{o.window}</td>
                  <td className="px-5 py-3 text-right tabular text-foreground/80">{o.depth}</td>
                  <td className="px-5 py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <div className="h-1.5 w-16 overflow-hidden rounded-full bg-surface-3">
                        <div
                          className={`h-full rounded-full ${
                            o.confidence >= 90 ? "bg-positive" : o.confidence >= 80 ? "bg-gold" : "bg-negative"
                          }`}
                          style={{ width: `${o.confidence}%` }}
                        />
                      </div>
                      <span className="w-8 text-right text-xs tabular text-muted">{o.confidence}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-right">
                    <Badge tone={STATUS_TONE[o.status]}>{o.status}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
