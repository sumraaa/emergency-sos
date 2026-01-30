"use client"

import { GlassCard } from "./glass-card"
import { cn } from "@/lib/utils"
import type { Hospital } from "@/lib/emergency-types"
import { Building2, Clock, MapPin, Bed, Star } from "lucide-react"

interface HospitalCardProps {
  hospital: Hospital
  isSelected?: boolean
  isTarget?: boolean
  onClick?: () => void
}

export function HospitalCard({
  hospital,
  isSelected,
  isTarget,
  onClick,
}: HospitalCardProps) {
  const capacityPercentage = (hospital.capacity.available / hospital.capacity.total) * 100

  return (
    <GlassCard
      variant={isTarget ? "glow" : "default"}
      glowColor="accent"
      className={cn(
        "cursor-pointer p-4 transition-all hover:bg-white/10",
        isSelected && "ring-2 ring-blue-500/50",
        isTarget && "border-blue-500/30"
      )}
      onClick={onClick}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-lg",
              isTarget ? "bg-blue-500/20" : "bg-white/10"
            )}
          >
            <Building2
              className={cn("h-5 w-5", isTarget ? "text-blue-400" : "text-white/70")}
            />
          </div>
          <div>
            <h4 className="font-semibold text-white">{hospital.name}</h4>
            <div className="flex items-center gap-1">
              <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
              <span className="text-xs text-muted-foreground">{hospital.rating}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-1">
        {hospital.specialties.slice(0, 3).map((specialty) => (
          <span
            key={specialty}
            className="rounded-full bg-white/10 px-2 py-0.5 text-xs text-white/70"
          >
            {specialty}
          </span>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2">
        <div className="flex items-center gap-1.5">
          <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
          <span className="text-xs text-muted-foreground">
            {hospital.distance.toFixed(1)} km
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5 text-muted-foreground" />
          <span className="text-xs text-muted-foreground">{hospital.eta} min</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Bed className="h-3.5 w-3.5 text-muted-foreground" />
          <span className="text-xs text-muted-foreground">
            {hospital.capacity.emergency} ER
          </span>
        </div>
      </div>

      {/* Capacity bar */}
      <div className="mt-3">
        <div className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground">Capacity</span>
          <span className="text-white/70">
            {hospital.capacity.available}/{hospital.capacity.total}
          </span>
        </div>
        <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
          <div
            className={cn(
              "h-full rounded-full transition-all",
              capacityPercentage > 50
                ? "bg-emerald-500"
                : capacityPercentage > 20
                  ? "bg-amber-500"
                  : "bg-red-500"
            )}
            style={{ width: `${capacityPercentage}%` }}
          />
        </div>
      </div>

      {isTarget && (
        <div className="mt-3 rounded-lg bg-blue-500/10 px-3 py-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-blue-400">TARGET HOSPITAL</span>
            <span className="font-mono text-sm font-bold text-blue-400">
              ETA {hospital.eta} min
            </span>
          </div>
        </div>
      )}
    </GlassCard>
  )
}
