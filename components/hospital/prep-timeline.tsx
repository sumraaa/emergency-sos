"use client"

import { GlassCard } from "@/components/emergency/glass-card"
import { cn } from "@/lib/utils"
import { Check, Clock, AlertCircle } from "lucide-react"

interface PrepStep {
  id: string
  name: string
  status: "completed" | "in-progress" | "pending" | "delayed"
  time?: string
  assignee?: string
}

interface PrepTimelineProps {
  steps: PrepStep[]
  patientEta: number
}

export function PrepTimeline({ steps, patientEta }: PrepTimelineProps) {
  const completedCount = steps.filter((s) => s.status === "completed").length
  const progress = (completedCount / steps.length) * 100

  return (
    <GlassCard className="p-4">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-white/60">
          Preparation Timeline
        </h3>
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4 text-amber-400" />
          <span className="text-sm font-medium text-amber-400">
            ETA: {patientEta} min
          </span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="mb-4">
        <div className="flex items-center justify-between text-xs">
          <span className="text-white/60">Preparation Progress</span>
          <span className="text-emerald-400">
            {completedCount}/{steps.length} complete
          </span>
        </div>
        <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-emerald-500 transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Timeline */}
      <div className="relative space-y-2">
        {steps.map((step, index) => {
          const isLast = index === steps.length - 1

          return (
            <div key={step.id} className="flex gap-3">
              {/* Timeline connector */}
              <div className="flex flex-col items-center">
                <div
                  className={cn(
                    "flex h-6 w-6 items-center justify-center rounded-full",
                    step.status === "completed" && "bg-emerald-500",
                    step.status === "in-progress" && "bg-amber-500 animate-pulse",
                    step.status === "pending" && "bg-white/20",
                    step.status === "delayed" && "bg-red-500"
                  )}
                >
                  {step.status === "completed" && (
                    <Check className="h-3.5 w-3.5 text-white" />
                  )}
                  {step.status === "in-progress" && (
                    <Clock className="h-3.5 w-3.5 text-white" />
                  )}
                  {step.status === "delayed" && (
                    <AlertCircle className="h-3.5 w-3.5 text-white" />
                  )}
                </div>
                {!isLast && (
                  <div
                    className={cn(
                      "w-0.5 flex-1",
                      step.status === "completed" ? "bg-emerald-500/50" : "bg-white/10"
                    )}
                  />
                )}
              </div>

              {/* Step content */}
              <div className="flex-1 pb-4">
                <div className="flex items-center justify-between">
                  <span
                    className={cn(
                      "text-sm font-medium",
                      step.status === "completed"
                        ? "text-white/70"
                        : step.status === "delayed"
                          ? "text-red-400"
                          : "text-white"
                    )}
                  >
                    {step.name}
                  </span>
                  {step.time && (
                    <span className="text-xs text-white/40">{step.time}</span>
                  )}
                </div>
                {step.assignee && (
                  <span className="text-xs text-white/50">{step.assignee}</span>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </GlassCard>
  )
}
