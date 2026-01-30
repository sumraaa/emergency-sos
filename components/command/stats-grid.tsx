"use client"

import React from "react"

import { GlassCard } from "@/components/emergency/glass-card"
import { cn } from "@/lib/utils"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"
import type { LucideIcon } from "lucide-react"

interface StatCardProps {
  title: string
  value: string | number
  subtitle?: string
  trend?: "up" | "down" | "neutral"
  trendValue?: string
  icon: LucideIcon
  iconColor?: string
  glowColor?: "primary" | "emergency" | "accent" | "success"
}

export function StatCard({
  title,
  value,
  subtitle,
  trend,
  trendValue,
  icon: Icon,
  iconColor = "text-white/70",
  glowColor = "primary",
}: StatCardProps) {
  const TrendIcon = trend === "up" ? TrendingUp : trend === "down" ? TrendingDown : Minus
  const trendColors = {
    up: "text-emerald-400",
    down: "text-red-400",
    neutral: "text-white/40",
  }

  return (
    <GlassCard variant="glow" glowColor={glowColor} className="p-4">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            {title}
          </p>
          <p className="mt-2 text-3xl font-bold text-white">{value}</p>
          {subtitle && <p className="mt-1 text-xs text-muted-foreground">{subtitle}</p>}
        </div>
        <div
          className={cn(
            "flex h-10 w-10 items-center justify-center rounded-lg bg-white/10",
            iconColor
          )}
        >
          <Icon className="h-5 w-5" />
        </div>
      </div>
      {trend && trendValue && (
        <div className="mt-3 flex items-center gap-1">
          <TrendIcon className={cn("h-3 w-3", trendColors[trend])} />
          <span className={cn("text-xs", trendColors[trend])}>{trendValue}</span>
        </div>
      )}
    </GlassCard>
  )
}

interface StatsGridProps {
  children: React.ReactNode
  className?: string
}

export function StatsGrid({ children, className }: StatsGridProps) {
  return (
    <div className={cn("grid gap-4 sm:grid-cols-2 lg:grid-cols-4", className)}>
      {children}
    </div>
  )
}
