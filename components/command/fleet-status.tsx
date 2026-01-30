"use client"

import { GlassCard } from "@/components/emergency/glass-card"
import { cn } from "@/lib/utils"
import { Truck, Battery, Wifi, MapPin } from "lucide-react"

interface Unit {
  id: string
  callSign: string
  status: "available" | "en-route" | "on-scene" | "offline"
  battery: number
  signal: number
  location: string
}

interface FleetStatusProps {
  units: Unit[]
}

export function FleetStatus({ units }: FleetStatusProps) {
  const statusColors = {
    available: "bg-emerald-500",
    "en-route": "bg-amber-500 animate-pulse",
    "on-scene": "bg-blue-500",
    offline: "bg-gray-500",
  }

  const statusLabels = {
    available: "Available",
    "en-route": "En Route",
    "on-scene": "On Scene",
    offline: "Offline",
  }

  const availableCount = units.filter((u) => u.status === "available").length
  const activeCount = units.filter(
    (u) => u.status === "en-route" || u.status === "on-scene"
  ).length

  return (
    <GlassCard className="p-4">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-white/60">
          Fleet Status
        </h3>
        <div className="flex items-center gap-3">
          <span className="text-xs text-emerald-400">{availableCount} Available</span>
          <span className="text-xs text-amber-400">{activeCount} Active</span>
        </div>
      </div>

      <div className="space-y-2">
        {units.map((unit) => (
          <div
            key={unit.id}
            className="flex items-center justify-between rounded-lg bg-white/5 p-3"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10">
                <Truck className="h-4 w-4 text-white/70" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-medium text-white">{unit.callSign}</span>
                  <div className={cn("h-2 w-2 rounded-full", statusColors[unit.status])} />
                </div>
                <span className="text-xs text-white/60">{statusLabels[unit.status]}</span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-white/40" />
                <span className="text-xs text-white/60">{unit.location}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Battery
                  className={cn(
                    "h-3.5 w-3.5",
                    unit.battery > 50
                      ? "text-emerald-400"
                      : unit.battery > 20
                        ? "text-amber-400"
                        : "text-red-400"
                  )}
                />
                <span className="text-xs text-white/60">{unit.battery}%</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Wifi
                  className={cn(
                    "h-3.5 w-3.5",
                    unit.signal > 70
                      ? "text-emerald-400"
                      : unit.signal > 40
                        ? "text-amber-400"
                        : "text-red-400"
                  )}
                />
                <span className="text-xs text-white/60">{unit.signal}%</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </GlassCard>
  )
}
