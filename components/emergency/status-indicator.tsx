"use client"

import { cn } from "@/lib/utils"

interface StatusIndicatorProps {
  status: "idle" | "active" | "warning" | "error" | "success"
  label: string
  value?: string
  size?: "sm" | "md" | "lg"
}

export function StatusIndicator({
  status,
  label,
  value,
  size = "md",
}: StatusIndicatorProps) {
  const statusColors = {
    idle: "bg-gray-500",
    active: "bg-emerald-500 animate-pulse",
    warning: "bg-amber-500 animate-pulse",
    error: "bg-red-500 animate-pulse",
    success: "bg-emerald-500",
  }

  const dotSizes = {
    sm: "h-2 w-2",
    md: "h-3 w-3",
    lg: "h-4 w-4",
  }

  const textSizes = {
    sm: "text-xs",
    md: "text-sm",
    lg: "text-base",
  }

  return (
    <div className="flex items-center gap-2">
      <div className={cn("rounded-full", statusColors[status], dotSizes[size])} />
      <div className="flex flex-col">
        <span className={cn("font-medium text-foreground", textSizes[size])}>
          {label}
        </span>
        {value && (
          <span className={cn("text-muted-foreground", textSizes[size])}>
            {value}
          </span>
        )}
      </div>
    </div>
  )
}
