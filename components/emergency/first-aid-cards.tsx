"use client"

import { useState } from "react"
import { GlassCard } from "./glass-card"
import { cn } from "@/lib/utils"
import { ChevronRight, Heart, Wind, Shield, AlertTriangle } from "lucide-react"

interface FirstAidStep {
  id: string
  title: string
  description: string
  icon: typeof Heart
  color: string
}

const firstAidSteps: FirstAidStep[] = [
  {
    id: "1",
    title: "Stay Calm",
    description: "Take deep breaths. Help is on the way. Stay on the line if possible.",
    icon: Shield,
    color: "text-blue-400",
  },
  {
    id: "2",
    title: "Check Breathing",
    description: "Ensure the person is breathing. Tilt head back gently to open airway if needed.",
    icon: Wind,
    color: "text-emerald-400",
  },
  {
    id: "3",
    title: "Stop Bleeding",
    description: "Apply firm pressure to any wounds using clean cloth. Keep pressure steady.",
    icon: Heart,
    color: "text-red-400",
  },
  {
    id: "4",
    title: "Don't Move",
    description: "Unless in immediate danger, do not move the injured person. Wait for help.",
    icon: AlertTriangle,
    color: "text-amber-400",
  },
]

export function FirstAidCards() {
  const [activeStep, setActiveStep] = useState(0)

  return (
    <GlassCard className="p-4">
      <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/80">
        First Aid Instructions
      </h3>

      <div className="space-y-2">
        {firstAidSteps.map((step, index) => {
          const Icon = step.icon
          const isActive = index === activeStep

          return (
            <button
              key={step.id}
              onClick={() => setActiveStep(index)}
              className={cn(
                "w-full rounded-lg p-3 text-left transition-all",
                isActive ? "bg-white/10" : "bg-white/5 hover:bg-white/8"
              )}
            >
              <div className="flex items-start gap-3">
                <div
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg",
                    isActive ? "bg-white/10" : "bg-white/5"
                  )}
                >
                  <Icon className={cn("h-4 w-4", step.color)} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium text-white">{step.title}</h4>
                    <ChevronRight
                      className={cn(
                        "h-4 w-4 text-white/40 transition-transform",
                        isActive && "rotate-90"
                      )}
                    />
                  </div>
                  {isActive && (
                    <p className="mt-1 text-sm text-white/60">{step.description}</p>
                  )}
                </div>
              </div>
            </button>
          )
        })}
      </div>
    </GlassCard>
  )
}
