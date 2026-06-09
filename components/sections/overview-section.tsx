"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { SpreadChart } from "@/components/spread-chart"
import { KPIS, OPPORTUNITIES, VENUES, formatPrice } from "@/lib/data"
import { ArrowUpRight, ArrowDownRight, Minus } from "lucide-react"

function TrendIcon({ trend }: { trend: "up" | "down" | "flat" }) {
  if (trend === "up") return <ArrowUpRight className="h-3.5 w-3.5 text-positive" aria-hidden />
  if (trend === "down") return <ArrowDownRight className="h-3.5 w-3.5 text-negative" aria-hidden />
  return <Minus className="h-3.5 w-3.5 text-muted" aria-hidden />
}

export function OverviewSection() {
  const armed = OPPORTUNITIES.filter((o) => o.status === "Armed")
  const healthyVenues = VENUES.filter((v) => v.health === "Healthy").length

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {KPIS.map((kpi) => (
          <Card key={kpi.label} className="flex flex-col gap-3 p-5">
            <div className="flex items-start justify-between gap-2">
              <span className="text-[11px] uppercase tracking-[0.14em] text-faint">{kpi.label}</span>
              <span
                className={`inline-flex items-center gap-1 text-xs tabular ${
                  kpi.trend === "up" ? "text-positive" : kpi.trend === "down" ? "text-negative" : "text-muted"
                }`}
              >
                <TrendIcon trend={kpi.trend} />
                {kpi.delta}
              </span>
            </div>
            <span className="font-display text-3xl font-semibold tabular tracking-tight text-foreground">
              {kpi.value}
            </span>
            <span className="text-xs leading-relaxed text-muted">{kpi.hint}</span>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Card className="flex flex-col gap-5 p-5 xl:col-span-2">
          <div className="flex items-center justify-between gap-3">
            <div className="flex flex-col gap-1">
              <h2 className="font-display text-base font-semibold tracking-tight text-foreground">
                Spread compression · 24h
              </h2>
              <p className="text-xs text-muted">Median net edge and surviving spread windows</p>
            </div>
            <div className="hidden items-center gap-4 text-xs sm:flex">
              <span className="flex items-center gap-2 text-muted">
                <span className="h-2 w-2 rounded-full bg-gold" aria-hidden /> Net edge %
              </span>
            </div>
          </div>
          <SpreadChart />
        </Card>

        <Card className="flex flex-col gap-4 p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-semibold tracking-tight text-foreground">Armed routes</h2>
            <Badge tone="positive" dot pulse>
              {armed.length} live
            </Badge>
          </div>
          <ul className="flex flex-col">
            {armed.map((o) => (
              <li
                key={o.symbol}
                className="flex items-center justify-between gap-3 border-b border-border/60 py-3 first:pt-0 last:border-0"
              >
                <div className="flex flex-col gap-0.5">
                  <span className="text-sm font-medium text-foreground">{o.symbol}</span>
                  <span className="text-xs text-muted">{o.route}</span>
                </div>
                <div className="flex flex-col items-end gap-0.5">
                  <span className="text-sm tabular text-positive">+{o.net.toFixed(2)}%</span>
                  <span className="text-xs tabular text-muted">
                    {o.window} · {o.depth}
                  </span>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-auto flex items-center justify-between border-t border-border pt-4 text-xs text-muted">
            <span>
              {healthyVenues}/{VENUES.length} venues healthy
            </span>
            <span className="tabular">BTC ref {formatPrice(104391.8)}</span>
          </div>
        </Card>
      </div>
    </div>
  )
}
