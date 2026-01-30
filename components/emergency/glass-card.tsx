"use client"

import { cn } from "@/lib/utils"
import type { ReactNode } from "react"

interface GlassCardProps {
  children: ReactNode
  className?: string
  variant?: "default" | "elevated" | "outline" | "glow"
  glowColor?: "primary" | "emergency" | "accent" | "success"
}

export function GlassCard({
  children,
  className,
  variant = "default",
  glowColor = "primary",
}: GlassCardProps) {
  const glowColors = {
    primary: "shadow-[0_0_30px_rgba(34,197,94,0.15)]",
    emergency: "shadow-[0_0_30px_rgba(239,68,68,0.2)]",
    accent: "shadow-[0_0_30px_rgba(59,130,246,0.15)]",
    success: "shadow-[0_0_30px_rgba(34,197,94,0.2)]",
  }

  return (
    <div
      className={cn(
        "rounded-2xl border border-white/10 backdrop-blur-xl transition-all duration-300",
        variant === "default" && "bg-white/5",
        variant === "elevated" && "bg-white/8 shadow-xl",
        variant === "outline" && "bg-transparent border-white/20",
        variant === "glow" && [
          "bg-white/5",
          glowColors[glowColor],
          "hover:shadow-[0_0_40px_rgba(34,197,94,0.25)]",
        ],
        className
      )}
    >
      {children}
    </div>
  )
}
