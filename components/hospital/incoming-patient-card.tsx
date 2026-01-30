"use client"

import { GlassCard } from "@/components/emergency/glass-card"
import { cn } from "@/lib/utils"
import {
  AlertTriangle,
  Clock,
  Truck,
  User,
  Heart,
  Activity,
  Droplets,
} from "lucide-react"

interface IncomingPatient {
  id: string
  ambulanceId: string
  eta: number
  priority: "critical" | "serious" | "stable"
  condition: string
  age?: number
  gender?: string
  vitals: {
    heartRate: number
    bloodPressure: string
    oxygenSat: number
  }
  triageCategory: string
  assignedDoctor?: string
  assignedBay?: string
}

interface IncomingPatientCardProps {
  patient: IncomingPatient
  onAccept?: () => void
  onAssign?: () => void
}

export function IncomingPatientCard({
  patient,
  onAccept,
  onAssign,
}: IncomingPatientCardProps) {
  const priorityColors = {
    critical: "border-red-500/50 bg-red-500/5",
    serious: "border-amber-500/50 bg-amber-500/5",
    stable: "border-emerald-500/50 bg-emerald-500/5",
  }

  const priorityBadgeColors = {
    critical: "bg-red-500/20 text-red-400",
    serious: "bg-amber-500/20 text-amber-400",
    stable: "bg-emerald-500/20 text-emerald-400",
  }

  return (
    <GlassCard
      className={cn("border-l-4 p-4", priorityColors[patient.priority])}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-lg",
              patient.priority === "critical"
                ? "bg-red-500/20"
                : patient.priority === "serious"
                  ? "bg-amber-500/20"
                  : "bg-emerald-500/20"
            )}
          >
            <AlertTriangle
              className={cn(
                "h-5 w-5",
                patient.priority === "critical"
                  ? "animate-pulse text-red-400"
                  : patient.priority === "serious"
                    ? "text-amber-400"
                    : "text-emerald-400"
              )}
            />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-white">{patient.condition}</span>
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 text-xs font-medium uppercase",
                  priorityBadgeColors[patient.priority]
                )}
              >
                {patient.priority}
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs text-white/60">
              <Truck className="h-3 w-3" />
              <span>{patient.ambulanceId}</span>
              {patient.age && patient.gender && (
                <>
                  <span className="text-white/30">|</span>
                  <User className="h-3 w-3" />
                  <span>
                    {patient.age}yo {patient.gender}
                  </span>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="text-right">
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4 text-amber-400" />
            <span className="font-mono text-xl font-bold text-amber-400">
              {patient.eta}
            </span>
            <span className="text-sm text-white/50">min</span>
          </div>
          <span className="text-xs text-white/40">ETA</span>
        </div>
      </div>

      {/* Vitals Preview */}
      <div className="mt-4 grid grid-cols-3 gap-2">
        <div className="flex items-center gap-2 rounded-lg bg-white/5 px-3 py-2">
          <Heart className="h-4 w-4 text-red-400" />
          <div>
            <span className="text-sm font-medium text-white">
              {patient.vitals.heartRate}
            </span>
            <span className="ml-1 text-xs text-white/50">BPM</span>
          </div>
        </div>
        <div className="flex items-center gap-2 rounded-lg bg-white/5 px-3 py-2">
          <Activity className="h-4 w-4 text-purple-400" />
          <div>
            <span className="text-sm font-medium text-white">
              {patient.vitals.bloodPressure}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2 rounded-lg bg-white/5 px-3 py-2">
          <Droplets className="h-4 w-4 text-blue-400" />
          <div>
            <span className="text-sm font-medium text-white">
              {patient.vitals.oxygenSat}%
            </span>
          </div>
        </div>
      </div>

      {/* Triage & Assignment */}
      <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4">
        <div>
          <span className="text-xs text-white/40">Triage: </span>
          <span className="text-sm font-medium text-white">
            {patient.triageCategory}
          </span>
        </div>
        <div className="flex gap-2">
          {patient.assignedDoctor ? (
            <span className="rounded-lg bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-400">
              Dr. {patient.assignedDoctor}
            </span>
          ) : (
            <button
              onClick={onAssign}
              className="rounded-lg bg-blue-500/20 px-3 py-1.5 text-xs font-medium text-blue-400 transition-colors hover:bg-blue-500/30"
            >
              Assign Doctor
            </button>
          )}
          {patient.assignedBay ? (
            <span className="rounded-lg bg-purple-500/10 px-3 py-1.5 text-xs font-medium text-purple-400">
              Bay {patient.assignedBay}
            </span>
          ) : (
            <button
              onClick={onAccept}
              className="rounded-lg bg-emerald-500/20 px-3 py-1.5 text-xs font-medium text-emerald-400 transition-colors hover:bg-emerald-500/30"
            >
              Assign Bay
            </button>
          )}
        </div>
      </div>
    </GlassCard>
  )
}
