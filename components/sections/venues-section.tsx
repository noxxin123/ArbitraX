"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { VENUES, type VenueHealth } from "@/lib/data"

const HEALTH_TONE: Record<VenueHealth, "positive" | "gold" | "negative"> = {
  Healthy: "positive",
  Degraded: "gold",
  Offline: "negative",
}

const HEALTH_DOT: Record<VenueHealth, string> = {
  Healthy: "bg-positive",
  Degraded: "bg-gold",
  Offline: "bg-negative",
}

export function VenuesSection() {
  const avgLatency = Math.round(VENUES.reduce((a, v) => a + v.latency, 0) / VENUES.length)
  const avgUptime = (VENUES.reduce((a, v) => a + v.uptime, 0) / VENUES.length).toFixed(2)

  const stats = [
    { label: "Connected venues", value: String(VENUES.length) },
    { label: "Avg latency", value: `${avgLatency}ms` },
    { label: "Avg uptime", value: `${avgUptime}%` },
  ]

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {stats.map((s) => (
          <Card key={s.label} className="flex flex-col gap-1 p-5">
            <span className="text-[11px] uppercase tracking-[0.14em] text-faint">{s.label}</span>
            <span className="font-display text-3xl font-semibold tabular text-foreground">{s.value}</span>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {VENUES.map((v) => (
          <Card key={v.name} className="flex flex-col gap-4 p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full ${HEALTH_DOT[v.health]}`} aria-hidden />
                <div className="flex flex-col">
                  <span className="text-base font-medium text-foreground">{v.name}</span>
                  <span className="text-xs text-muted">{v.desc}</span>
                </div>
              </div>
              <Badge tone={HEALTH_TONE[v.health]}>{v.health}</Badge>
            </div>

            <div className="grid grid-cols-2 gap-x-4 gap-y-3 border-t border-border pt-4">
              <div className="flex flex-col gap-0.5">
                <span className="text-[11px] uppercase tracking-[0.12em] text-faint">Latency</span>
                <span className="text-sm tabular text-foreground">{v.latency}ms</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-[11px] uppercase tracking-[0.12em] text-faint">Uptime</span>
                <span className="text-sm tabular text-foreground">{v.uptime}%</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-[11px] uppercase tracking-[0.12em] text-faint">Routing role</span>
                <span className="text-sm text-foreground">{v.role}</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-[11px] uppercase tracking-[0.12em] text-faint">Feed</span>
                <span className="text-sm text-foreground">{v.feed}</span>
              </div>
            </div>

            <div className="flex flex-col gap-2 border-t border-border pt-4">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted">Feed quality</span>
                <span className="tabular text-foreground">{v.quality}%</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-3">
                <div
                  className={`h-full rounded-full ${
                    v.quality >= 90 ? "bg-positive" : v.quality >= 80 ? "bg-gold" : "bg-negative"
                  }`}
                  style={{ width: `${v.quality}%` }}
                />
              </div>
              <span className="text-xs text-muted">{v.mode}</span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
