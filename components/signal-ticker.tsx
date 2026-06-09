import { SIGNAL_TICKER } from "@/lib/data"
import { cn } from "@/lib/utils"

export function SignalTicker() {
  const items = [...SIGNAL_TICKER, ...SIGNAL_TICKER]
  return (
    <div className="relative overflow-hidden rounded-full border border-border bg-surface/60">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-surface to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-surface to-transparent" />
      <div className="flex w-max animate-marquee items-center gap-8 py-2.5 pl-4 tabular">
        {items.map((item, i) => (
          <span
            key={i}
            className={cn(
              "flex items-center gap-2 whitespace-nowrap text-xs",
              item.hot ? "text-gold" : "text-muted",
            )}
          >
            {item.hot ? (
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            ) : (
              <span className="h-1 w-1 rounded-full bg-faint" />
            )}
            {item.text}
          </span>
        ))}
      </div>
    </div>
  )
}
