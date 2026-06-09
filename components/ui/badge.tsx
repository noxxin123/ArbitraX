import { cn } from "@/lib/utils"

type Tone = "neutral" | "gold" | "positive" | "negative" | "info"

const toneMap: Record<Tone, string> = {
  neutral: "border-border bg-surface-2 text-muted",
  gold: "border-gold/25 bg-gold/10 text-gold",
  positive: "border-positive/25 bg-positive/10 text-positive",
  negative: "border-negative/25 bg-negative/10 text-negative",
  info: "border-info/25 bg-info/10 text-info",
}

export function Badge({
  tone = "neutral",
  dot = false,
  pulse = false,
  className,
  children,
}: {
  tone?: Tone
  dot?: boolean
  pulse?: boolean
  className?: string
  children: React.ReactNode
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium tracking-wide",
        toneMap[tone],
        className,
      )}
    >
      {dot ? (
        <span
          className={cn(
            "h-1.5 w-1.5 rounded-full bg-current",
            pulse && "animate-pulse-dot",
          )}
        />
      ) : null}
      {children}
    </span>
  )
}
