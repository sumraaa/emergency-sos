"use client"

import { GlassCard } from "@/components/emergency/glass-card"
import { cn } from "@/lib/utils"
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  CornerDownLeft,
  CornerDownRight,
  MapPin,
  Flag,
} from "lucide-react"

interface RouteStep {
  id: string
  instruction: string
  distance: string
  direction: "left" | "right" | "straight" | "u-turn-left" | "u-turn-right"
  isActive?: boolean
  isCompleted?: boolean
}

interface RouteStepsProps {
  steps: RouteStep[]
  currentStepIndex: number
}

export function RouteSteps({ steps, currentStepIndex }: RouteStepsProps) {
  const getDirectionIcon = (direction: RouteStep["direction"]) => {
    switch (direction) {
      case "left":
        return ArrowLeft
      case "right":
        return ArrowRight
      case "u-turn-left":
        return CornerDownLeft
      case "u-turn-right":
        return CornerDownRight
      default:
        return ArrowUp
    }
  }

  return (
    <GlassCard className="p-4">
      <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/60">
        Route Navigation
      </h3>

      <div className="relative space-y-1">
        {/* Start marker */}
        <div className="flex items-center gap-3 rounded-lg bg-emerald-500/10 p-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/20">
            <MapPin className="h-4 w-4 text-emerald-400" />
          </div>
          <span className="text-sm font-medium text-emerald-400">Current Location</span>
        </div>

        {/* Steps */}
        {steps.map((step, index) => {
          const Icon = getDirectionIcon(step.direction)
          const isActive = index === currentStepIndex
          const isCompleted = index < currentStepIndex

          return (
            <div
              key={step.id}
              className={cn(
                "flex items-center gap-3 rounded-lg p-2 transition-all",
                isActive && "bg-white/10",
                isCompleted && "opacity-50"
              )}
            >
              {/* Line connector */}
              <div className="relative flex h-8 w-8 items-center justify-center">
                {index < steps.length - 1 && (
                  <div
                    className={cn(
                      "absolute left-1/2 top-8 h-8 w-0.5 -translate-x-1/2",
                      isCompleted ? "bg-emerald-500/50" : "bg-white/10"
                    )}
                  />
                )}
                <div
                  className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-full",
                    isActive
                      ? "bg-emerald-500"
                      : isCompleted
                        ? "bg-emerald-500/30"
                        : "bg-white/10"
                  )}
                >
                  <Icon
                    className={cn(
                      "h-4 w-4",
                      isActive
                        ? "text-white"
                        : isCompleted
                          ? "text-emerald-400"
                          : "text-white/50"
                    )}
                  />
                </div>
              </div>

              <div className="flex-1">
                <p
                  className={cn(
                    "text-sm",
                    isActive ? "font-medium text-white" : "text-white/70"
                  )}
                >
                  {step.instruction}
                </p>
              </div>

              <span
                className={cn(
                  "text-xs",
                  isActive ? "text-emerald-400" : "text-white/40"
                )}
              >
                {step.distance}
              </span>
            </div>
          )
        })}

        {/* Destination marker */}
        <div className="flex items-center gap-3 rounded-lg bg-blue-500/10 p-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-500/20">
            <Flag className="h-4 w-4 text-blue-400" />
          </div>
          <span className="text-sm font-medium text-blue-400">Destination</span>
        </div>
      </div>
    </GlassCard>
  )
}
