"use client"

import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"
import { SPREAD_SERIES } from "@/lib/data"

function ChartTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-lg border border-border bg-surface-3 px-3 py-2 text-xs shadow-lg tabular">
      <div className="mb-1 font-medium text-foreground">{label}</div>
      <div className="flex items-center gap-2 text-gold">
        <span className="h-1.5 w-1.5 rounded-full bg-gold" />
        Net edge {payload[0].value.toFixed(2)}%
      </div>
      <div className="mt-0.5 text-muted">
        {payload[0].payload.windows.toLocaleString()} windows
      </div>
    </div>
  )
}

export function SpreadChart() {
  return (
    <div className="h-[240px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={SPREAD_SERIES}
          margin={{ top: 8, right: 8, left: -20, bottom: 0 }}
        >
          <defs>
            <linearGradient id="edgeFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="hsl(39 64% 62%)" stopOpacity={0.28} />
              <stop offset="100%" stopColor="hsl(39 64% 62%)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis
            dataKey="t"
            tickLine={false}
            axisLine={false}
            tick={{ fill: "hsl(214 12% 44%)", fontSize: 11 }}
            dy={8}
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            tick={{ fill: "hsl(214 12% 44%)", fontSize: 11 }}
            tickFormatter={(v) => `${v}%`}
            width={48}
          />
          <Tooltip
            content={<ChartTooltip />}
            cursor={{ stroke: "hsl(214 18% 16%)", strokeWidth: 1 }}
          />
          <Area
            type="monotone"
            dataKey="edge"
            stroke="hsl(39 64% 62%)"
            strokeWidth={2}
            fill="url(#edgeFill)"
            dot={false}
            activeDot={{
              r: 4,
              fill: "hsl(39 64% 62%)",
              stroke: "hsl(213 28% 5%)",
              strokeWidth: 2,
            }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
