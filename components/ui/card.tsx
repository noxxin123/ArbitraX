import { cn } from "@/lib/utils"

export function Card({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <div
      className={cn(
        "rounded-lg border border-border bg-surface",
        "shadow-[0_1px_0_0_hsl(var(--foreground)/0.03)_inset,0_24px_48px_-24px_rgba(0,0,0,0.6)]",
        className,
      )}
    >
      {children}
    </div>
  )
}

export function SectionTitle({
  eyebrow,
  title,
  action,
}: {
  eyebrow?: string
  title: string
  action?: React.ReactNode
}) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        {eyebrow ? (
          <span className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.16em] text-faint">
            {eyebrow}
          </span>
        ) : null}
        <h2 className="font-display text-lg font-semibold tracking-tight text-foreground text-balance">
          {title}
        </h2>
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  )
}
