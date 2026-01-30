"use client"

import { GlassCard } from "./glass-card"
import { cn } from "@/lib/utils"
import type { Ambulance } from "@/lib/emergency-types"
import { Truck, Users, Clock, MapPin } from "lucide-react"

interface AmbulanceCardProps {
  ambulance: Ambulance
  isAssigned?: boolean
  isSelected?: boolean
  onClick?: () => void
}

export function AmbulanceCard({
  ambulance,
  isAssigned,
  isSelected,
  onClick,
}: AmbulanceCardProps) {
  const statusColors = {
    available: "bg-emerald-500",
    "en-route": "bg-amber-500 animate-pulse",
    "on-scene": "bg-blue-500",
    transporting: "bg-purple-500",
  }

  const typeLabels = {
    basic: "Basic Life Support",
    advanced: "Advanced Life Support",
    critical: "Critical Care Unit",
  }

  return (
    <GlassCard
      variant={isAssigned ? "glow" : "default"}
      glowColor="success"
      className={cn(
        "cursor-pointer p-4 transition-all hover:bg-white/10",
        isSelected && "ring-2 ring-emerald-500/50",
        isAssigned && "border-emerald-500/30"
      )}
      onClick={onClick}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-lg",
              isAssigned ? "bg-emerald-500/20" : "bg-white/10"
            )}
          >
            <Truck
              className={cn("h-5 w-5", isAssigned ? "text-emerald-400" : "text-white/70")}
            />
          </div>
          <div>
            <h4 className="font-semibold text-white">{ambulance.callSign}</h4>
            <p className="text-xs text-muted-foreground">{typeLabels[ambulance.type]}</p>
          </div>
        </div>
        <div className={cn("h-2.5 w-2.5 rounded-full", statusColors[ambulance.status])} />
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2">
        <div className="flex items-center gap-1.5">
          <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
          <span className="text-xs text-muted-foreground">
            {ambulance.distance.toFixed(1)} km
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5 text-muted-foreground" />
          <span className="text-xs text-muted-foreground">{ambulance.eta} min</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Users className="h-3.5 w-3.5 text-muted-foreground" />
          <span className="text-xs text-muted-foreground">{ambulance.crew} crew</span>
        </div>
      </div>

      {isAssigned && (
        <div className="mt-3 rounded-lg bg-emerald-500/10 px-3 py-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-emerald-400">DISPATCHED</span>
            <span className="font-mono text-sm font-bold text-emerald-400">
              ETA {ambulance.eta} min
            </span>
          </div>
        </div>
      )}
    </GlassCard>
  )
}
