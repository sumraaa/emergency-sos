"use client"

import { GlassCard } from "@/components/emergency/glass-card"
import { cn } from "@/lib/utils"
import { AlertTriangle, Clock, MapPin, Truck, User } from "lucide-react"

interface Incident {
  id: string
  type: "critical" | "serious" | "minor"
  description: string
  location: string
  time: string
  assignedUnit?: string
  eta?: number
  status: "pending" | "dispatched" | "en-route" | "on-scene"
}

interface IncidentListProps {
  incidents: Incident[]
  onSelectIncident?: (incident: Incident) => void
  selectedId?: string
}

export function IncidentList({ incidents, onSelectIncident, selectedId }: IncidentListProps) {
  const typeColors = {
    critical: "bg-red-500",
    serious: "bg-amber-500",
    minor: "bg-blue-500",
  }

  const statusLabels = {
    pending: { label: "Pending", color: "text-amber-400 bg-amber-500/10" },
    dispatched: { label: "Dispatched", color: "text-blue-400 bg-blue-500/10" },
    "en-route": { label: "En Route", color: "text-emerald-400 bg-emerald-500/10" },
    "on-scene": { label: "On Scene", color: "text-purple-400 bg-purple-500/10" },
  }

  return (
    <GlassCard className="p-4">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-white/60">
          Active Incidents
        </h3>
        <span className="rounded-full bg-red-500/20 px-2 py-0.5 text-xs font-medium text-red-400">
          {incidents.length} Active
        </span>
      </div>

      <div className="space-y-2">
        {incidents.map((incident) => (
          <button
            key={incident.id}
            onClick={() => onSelectIncident?.(incident)}
            className={cn(
              "w-full rounded-lg p-3 text-left transition-all hover:bg-white/10",
              selectedId === incident.id ? "bg-white/10 ring-1 ring-white/20" : "bg-white/5"
            )}
          >
            <div className="flex items-start gap-3">
              <div className="mt-1">
                <div className={cn("h-2.5 w-2.5 rounded-full", typeColors[incident.type])} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="truncate font-medium text-white">{incident.description}</h4>
                  <span
                    className={cn(
                      "shrink-0 rounded-full px-2 py-0.5 text-xs font-medium",
                      statusLabels[incident.status].color
                    )}
                  >
                    {statusLabels[incident.status].label}
                  </span>
                </div>

                <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-white/60">
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {incident.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {incident.time}
                  </span>
                  {incident.assignedUnit && (
                    <span className="flex items-center gap-1">
                      <Truck className="h-3 w-3 text-emerald-400" />
                      <span className="text-emerald-400">{incident.assignedUnit}</span>
                    </span>
                  )}
                  {incident.eta && (
                    <span className="flex items-center gap-1 text-amber-400">
                      <AlertTriangle className="h-3 w-3" />
                      ETA {incident.eta} min
                    </span>
                  )}
                </div>
              </div>
            </div>
          </button>
        ))}

        {incidents.length === 0 && (
          <div className="py-8 text-center">
            <User className="mx-auto h-8 w-8 text-white/20" />
            <p className="mt-2 text-sm text-white/40">No active incidents</p>
          </div>
        )}
      </div>
    </GlassCard>
  )
}
