"use client"

import { Menu, Search, Bell } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export function Topbar({
  title,
  description,
  onMenu,
}: {
  title: string
  description: string
  onMenu: () => void
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="flex flex-col gap-4 px-4 py-4 sm:px-6 lg:px-8 lg:py-5">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={onMenu}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted hover:text-foreground lg:hidden"
              aria-label="Open navigation"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="min-w-0">
              <h1 className="font-display text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                {title}
              </h1>
              <p className="mt-0.5 hidden text-sm text-muted sm:block text-pretty">
                {description}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Badge tone="positive" dot pulse className="hidden md:inline-flex">
              Feeds live
            </Badge>
            <button
              className="hidden h-11 w-11 items-center justify-center rounded-full border border-border text-muted hover:text-foreground sm:flex"
              aria-label="Search"
            >
              <Search className="h-[18px] w-[18px]" />
            </button>
            <button
              className="relative hidden h-11 w-11 items-center justify-center rounded-full border border-border text-muted hover:text-foreground sm:flex"
              aria-label="Notifications"
            >
              <Bell className="h-[18px] w-[18px]" />
              <span className="absolute right-3 top-3 h-1.5 w-1.5 rounded-full bg-gold" />
            </button>
            <Button variant="primary" className="px-3 sm:px-4">
              Arm simulation
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
