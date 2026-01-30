"use client"

import { useEffect, useState } from "react"
import { GlassCard } from "@/components/emergency/glass-card"
import { cn } from "@/lib/utils"
import { Heart, Activity, Thermometer, Droplets } from "lucide-react"

interface VitalSign {
  name: string
  value: number
  unit: string
  min: number
  max: number
  normalMin: number
  normalMax: number
  icon: typeof Heart
  color: string
}

interface PatientVitalsProps {
  heartRate?: number
  bloodPressureSys?: number
  bloodPressureDia?: number
  oxygenSat?: number
  temperature?: number
  isConnected?: boolean
}

export function PatientVitals({
  heartRate = 78,
  bloodPressureSys = 120,
  bloodPressureDia = 80,
  oxygenSat = 98,
  temperature = 37.2,
  isConnected = true,
}: PatientVitalsProps) {
  const [animatedHeartRate, setAnimatedHeartRate] = useState(heartRate)
  const [pulse, setPulse] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate slight variations
      setAnimatedHeartRate(heartRate + Math.floor(Math.random() * 5) - 2)
      setPulse(true)
      setTimeout(() => setPulse(false), 200)
    }, 1000)

    return () => clearInterval(interval)
  }, [heartRate])

  const vitals: VitalSign[] = [
    {
      name: "Heart Rate",
      value: animatedHeartRate,
      unit: "BPM",
      min: 40,
      max: 200,
      normalMin: 60,
      normalMax: 100,
      icon: Heart,
      color: "text-red-400",
    },
    {
      name: "SpO2",
      value: oxygenSat,
      unit: "%",
      min: 80,
      max: 100,
      normalMin: 95,
      normalMax: 100,
      icon: Droplets,
      color: "text-blue-400",
    },
    {
      name: "Temperature",
      value: temperature,
      unit: "°C",
      min: 35,
      max: 42,
      normalMin: 36.5,
      normalMax: 37.5,
      icon: Thermometer,
      color: "text-amber-400",
    },
  ]

  const isNormal = (vital: VitalSign) =>
    vital.value >= vital.normalMin && vital.value <= vital.normalMax

  return (
    <GlassCard className="p-4">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-white/60">
          Patient Vitals
        </h3>
        <div className="flex items-center gap-2">
          <div
            className={cn(
              "h-2 w-2 rounded-full",
              isConnected ? "animate-pulse bg-emerald-500" : "bg-red-500"
            )}
          />
          <span className="text-xs text-white/60">
            {isConnected ? "Monitoring" : "Disconnected"}
          </span>
        </div>
      </div>

      <div className="grid gap-4">
        {vitals.map((vital) => {
          const Icon = vital.icon
          const percentage =
            ((vital.value - vital.min) / (vital.max - vital.min)) * 100

          return (
            <div
              key={vital.name}
              className="rounded-lg bg-white/5 p-3"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Icon
                    className={cn(
                      "h-5 w-5",
                      vital.color,
                      vital.name === "Heart Rate" && pulse && "scale-125"
                    )}
                    style={{
                      transition: "transform 0.1s ease-out",
                    }}
                  />
                  <span className="text-sm text-white/70">{vital.name}</span>
                </div>
                <div className="flex items-baseline gap-1">
                  <span
                    className={cn(
                      "font-mono text-2xl font-bold",
                      isNormal(vital) ? "text-white" : "text-amber-400"
                    )}
                  >
                    {vital.name === "Temperature"
                      ? vital.value.toFixed(1)
                      : vital.value}
                  </span>
                  <span className="text-sm text-white/50">{vital.unit}</span>
                </div>
              </div>

              {/* Progress bar */}
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className={cn(
                    "h-full rounded-full transition-all duration-300",
                    isNormal(vital) ? "bg-emerald-500" : "bg-amber-500"
                  )}
                  style={{ width: `${Math.min(100, percentage)}%` }}
                />
              </div>
              <div className="mt-1 flex justify-between text-xs text-white/40">
                <span>{vital.min}</span>
                <span className="text-emerald-400/60">
                  Normal: {vital.normalMin}-{vital.normalMax}
                </span>
                <span>{vital.max}</span>
              </div>
            </div>
          )
        })}

        {/* Blood Pressure (special display) */}
        <div className="rounded-lg bg-white/5 p-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-purple-400" />
              <span className="text-sm text-white/70">Blood Pressure</span>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="font-mono text-2xl font-bold text-white">
                {bloodPressureSys}/{bloodPressureDia}
              </span>
              <span className="text-sm text-white/50">mmHg</span>
            </div>
          </div>
        </div>
      </div>
    </GlassCard>
  )
}
