import { cn } from "@/lib/utils"

type Variant = "primary" | "ghost" | "outline"

const variantMap: Record<Variant, string> = {
  primary:
    "bg-gold text-background hover:bg-gold/90 shadow-[0_8px_24px_-8px_hsl(var(--gold)/0.5)]",
  ghost:
    "bg-surface-2 text-foreground border border-border hover:bg-surface-3",
  outline:
    "bg-transparent text-muted border border-border hover:text-foreground hover:border-foreground/30",
}

export function Button({
  variant = "primary",
  className,
  children,
  ...props
}: {
  variant?: Variant
  className?: string
  children: React.ReactNode
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={cn(
        "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-4 text-sm font-medium",
        "transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        "disabled:cursor-not-allowed disabled:opacity-50",
        variantMap[variant],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}
