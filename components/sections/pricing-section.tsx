"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { PLANS } from "@/lib/data"
import { Check } from "lucide-react"

export function PricingSection() {
  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {PLANS.map((plan) => (
          <Card
            key={plan.tier}
            className={`flex flex-col gap-6 p-6 ${
              plan.highlighted ? "border-gold/30 bg-gold/[0.04] ring-1 ring-gold/20" : ""
            }`}
          >
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-sm uppercase tracking-[0.16em] text-faint">{plan.tier}</span>
                {plan.highlighted ? <Badge tone="gold">Most adopted</Badge> : null}
              </div>
              <div className="flex items-baseline gap-2">
                <span className="font-display text-4xl font-semibold tabular tracking-tight text-foreground">
                  {plan.price}
                </span>
                <span className="text-sm text-muted">{plan.cadence}</span>
              </div>
              <p className="text-pretty text-sm leading-relaxed text-muted">{plan.tagline}</p>
            </div>

            <Button variant={plan.highlighted ? "primary" : "outline"} className="w-full">
              {plan.cta}
            </Button>

            <ul className="flex flex-col gap-3 border-t border-border pt-5">
              {plan.features.map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm text-foreground/85">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                  <span className="leading-relaxed">{f}</span>
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>

      <Card className="p-5">
        <p className="text-xs leading-relaxed text-muted">
          ArbitraX surfaces modeled spread opportunities on public and authenticated market data. It does not provide
          investment advice or guarantee execution. Net-edge figures assume documented fee and slippage parameters and
          may differ materially from realized fills.
        </p>
      </Card>
    </div>
  )
}
