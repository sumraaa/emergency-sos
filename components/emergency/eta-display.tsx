"use client"

import { useEffect, useState } from "react"
import { GlassCard } from "./glass-card"
import { cn } from "@/lib/utils"

interface ETADisplayProps {
  eta: number // in minutes
  label: string
  isActive: boolean
  variant?: "ambulance" | "hospital"
}

export function ETADisplay({ eta, label, isActive, variant = "ambulance" }: ETADisplayProps) {
  const [displayEta, setDisplayEta] = useState(eta)

  useEffect(() => {
    if (!isActive) {
      setDisplayEta(eta)
      return
    }

    // Countdown timer when active
    const interval = setInterval(() => {
      setDisplayEta((prev) => Math.max(0, prev - 1 / 60))
    }, 1000)

    return () => clearInterval(interval)
  }, [eta, isActive])

  const minutes = Math.floor(displayEta)
  const seconds = Math.floor((displayEta - minutes) * 60)

  return (
    <GlassCard
      variant="glow"
      glowColor={variant === "ambulance" ? "success" : "accent"}
      className="p-4"
    >
      <div className="flex flex-col items-center">
        <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          {label}
        </span>
        <div className="mt-2 flex items-baseline gap-1">
          <span
            className={cn(
              "font-mono text-4xl font-bold",
              variant === "ambulance" ? "text-emerald-400" : "text-blue-400"
            )}
          >
            {minutes}
          </span>
          <span className="text-lg text-muted-foreground">:</span>
          <span
            className={cn(
              "font-mono text-2xl font-bold",
              variant === "ambulance" ? "text-emerald-400" : "text-blue-400"
            )}
          >
            {seconds.toString().padStart(2, "0")}
          </span>
        </div>
        <span className="mt-1 text-xs text-muted-foreground">minutes</span>

        {/* Progress indicator */}
        {isActive && (
          <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className={cn(
                "h-full rounded-full transition-all duration-1000",
                variant === "ambulance" ? "bg-emerald-500" : "bg-blue-500"
              )}
              style={{ width: `${Math.max(0, 100 - (displayEta / eta) * 100)}%` }}
            />
          </div>
        )}
      </div>
    </GlassCard>
  )
}
