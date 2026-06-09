"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AUDIT_LOG, type AuditSeverity } from "@/lib/data"

const SEVERITY_DOT: Record<AuditSeverity, string> = {
  info: "bg-faint",
  success: "bg-positive",
  warning: "bg-gold",
  critical: "bg-negative",
}

const SEVERITY_TONE: Record<AuditSeverity, "positive" | "gold" | "negative" | "neutral"> = {
  info: "neutral",
  success: "positive",
  warning: "gold",
  critical: "negative",
}

const CATEGORIES = ["All", "Execution", "Governance", "Inventory", "Feed Health", "Risk"] as const

export function AuditSection() {
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]>("All")
  const rows = AUDIT_LOG.filter((e) => cat === "All" || e.category === cat)

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-1 rounded-full border border-border bg-surface-2 p-1">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCat(c)}
            className={`rounded-full px-3 py-1.5 text-xs transition-colors ${
              cat === c ? "bg-gold text-background" : "text-muted hover:text-foreground"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <Card className="p-0">
        {rows.length === 0 ? (
          <p className="px-5 py-8 text-center text-sm text-muted">No events in this category.</p>
        ) : (
          <ol className="flex flex-col">
            {rows.map((e, i) => (
              <li
                key={e.id}
                className={`flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-start sm:gap-5 ${
                  i !== rows.length - 1 ? "border-b border-border/60" : ""
                }`}
              >
                <div className="flex shrink-0 items-center gap-3 sm:w-40 sm:flex-col sm:items-start sm:gap-1">
                  <span className="font-mono text-xs tabular text-foreground">{e.time}</span>
                  <span className="text-xs text-muted">
                    {e.date} · {e.id}
                  </span>
                </div>

                <div className="flex flex-1 flex-col gap-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`h-2 w-2 rounded-full ${SEVERITY_DOT[e.severity]}`} aria-hidden />
                    <span className="text-sm font-medium text-foreground">{e.event}</span>
                    <Badge tone={SEVERITY_TONE[e.severity]}>{e.category}</Badge>
                  </div>
                  <p className="text-sm leading-relaxed text-muted">{e.detail}</p>
                  <span className="text-xs text-muted">
                    actor: <span className="font-mono text-foreground/70">{e.actor}</span>
                  </span>
                </div>
              </li>
            ))}
          </ol>
        )}
      </Card>
    </div>
  )
}
