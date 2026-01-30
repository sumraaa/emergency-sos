"use client"

import { GlassCard } from "@/components/emergency/glass-card"
import { cn } from "@/lib/utils"

interface CapacityData {
  name: string
  used: number
  total: number
  color: string
}

interface CapacityMeterProps {
  data: CapacityData[]
  title: string
}

export function CapacityMeter({ data, title }: CapacityMeterProps) {
  return (
    <GlassCard className="p-4">
      <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/60">
        {title}
      </h3>

      <div className="space-y-4">
        {data.map((item) => {
          const percentage = (item.used / item.total) * 100
          const available = item.total - item.used

          return (
            <div key={item.name}>
              <div className="flex items-center justify-between text-sm">
                <span className="text-white/70">{item.name}</span>
                <div className="flex items-center gap-2">
                  <span
                    className={cn(
                      "font-medium",
                      percentage > 90
                        ? "text-red-400"
                        : percentage > 70
                          ? "text-amber-400"
                          : "text-emerald-400"
                    )}
                  >
                    {available} available
                  </span>
                  <span className="text-white/40">/ {item.total}</span>
                </div>
              </div>

              <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className={cn("h-full rounded-full transition-all duration-500")}
                  style={{
                    width: `${percentage}%`,
                    backgroundColor: item.color,
                  }}
                />
              </div>

              <div className="mt-1 flex justify-between text-xs text-white/40">
                <span>{item.used} occupied</span>
                <span>{percentage.toFixed(0)}%</span>
              </div>
            </div>
          )
        })}
      </div>
    </GlassCard>
  )
}
