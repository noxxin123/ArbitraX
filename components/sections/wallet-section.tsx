"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Wallet, ShieldCheck, KeyRound, Link2 } from "lucide-react"

interface ConnectorOption {
  name: string
  kind: string
  desc: string
  recommended?: boolean
}

const CONNECTORS: ConnectorOption[] = [
  {
    name: "Read-only API key",
    kind: "Recommended",
    recommended: true,
    desc: "Paste exchange API keys with trade scope disabled. Used for live quote sync only.",
  },
  {
    name: "Self-custody wallet",
    kind: "Settlement",
    desc: "Link a self-custody address as the settlement reference for inventory accounting.",
  },
  {
    name: "Sub-account routing",
    kind: "Capital phase",
    desc: "Provision an isolated exchange sub-account for capital deployment workflows.",
  },
]

export function WalletSection() {
  const [connected, setConnected] = useState(false)
  const address = "0x7a3f…D914"

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      <Card className="flex flex-col gap-5 p-6 lg:col-span-1">
        <div className="flex items-center justify-between">
          <span className="font-display text-base font-semibold tracking-tight text-foreground">
            Settlement wallet
          </span>
          <Badge tone={connected ? "positive" : "neutral"} dot pulse={connected}>
            {connected ? "Linked" : "Not linked"}
          </Badge>
        </div>

        <div className="flex flex-col items-center gap-4 rounded-2xl border border-border bg-surface-2 px-5 py-8 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/30 bg-gold/10">
            <Wallet className="h-6 w-6 text-gold" aria-hidden />
          </div>
          {connected ? (
            <div className="flex flex-col gap-1">
              <span className="font-mono text-sm text-foreground">{address}</span>
              <span className="text-xs text-muted">Reference only · paper mode</span>
            </div>
          ) : (
            <p className="max-w-[15rem] text-xs leading-relaxed text-muted">
              Connect a self-custody address to anchor inventory accounting.
            </p>
          )}
          <Button variant={connected ? "outline" : "primary"} onClick={() => setConnected((c) => !c)} className="w-full">
            {connected ? "Disconnect" : "Connect wallet"}
          </Button>
        </div>

        <div className="flex items-start gap-3 rounded-xl border border-border bg-surface-2 p-3">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-positive" aria-hidden />
          <p className="text-xs leading-relaxed text-muted">
            ArbitraX never requests withdrawal permissions. Trade execution stays inside your own venue accounts.
          </p>
        </div>
      </Card>

      <Card className="flex flex-col gap-4 p-6 lg:col-span-2">
        <span className="font-display text-base font-semibold tracking-tight text-foreground">Connector options</span>
        <ul className="flex flex-col gap-3">
          {CONNECTORS.map((c) => (
            <li
              key={c.name}
              className="flex flex-col gap-3 rounded-xl border border-border bg-surface-2 p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-surface">
                  {c.recommended ? (
                    <KeyRound className="h-4 w-4 text-gold" aria-hidden />
                  ) : (
                    <Link2 className="h-4 w-4 text-muted" aria-hidden />
                  )}
                </div>
                <div className="flex flex-col gap-0.5">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-foreground">{c.name}</span>
                    <Badge tone={c.recommended ? "positive" : "neutral"}>{c.kind}</Badge>
                  </div>
                  <span className="max-w-md text-xs leading-relaxed text-muted">{c.desc}</span>
                </div>
              </div>
              <Button variant="outline" className="shrink-0 self-start sm:self-center">
                Configure
              </Button>
            </li>
          ))}
        </ul>
        <div className="mt-2 border-t border-border pt-4 text-xs leading-relaxed text-muted">
          Authenticated connectors unlock with the Operator plan. All credentials are scoped, encrypted at rest, and
          never grant withdrawal access.
        </div>
      </Card>
    </div>
  )
}
