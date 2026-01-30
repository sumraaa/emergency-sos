"use client"

import { GlassCard } from "@/components/emergency/glass-card"
import { cn } from "@/lib/utils"
import { User, Stethoscope, Syringe, ClipboardList } from "lucide-react"

interface StaffMember {
  id: string
  name: string
  role: "doctor" | "nurse" | "paramedic" | "admin"
  specialty?: string
  status: "available" | "busy" | "on-break" | "off-duty"
  currentPatient?: string
}

interface StaffGridProps {
  staff: StaffMember[]
  title?: string
}

export function StaffGrid({ staff, title = "On-Duty Staff" }: StaffGridProps) {
  const roleIcons = {
    doctor: Stethoscope,
    nurse: Syringe,
    paramedic: User,
    admin: ClipboardList,
  }

  const statusColors = {
    available: "bg-emerald-500",
    busy: "bg-amber-500",
    "on-break": "bg-blue-500",
    "off-duty": "bg-gray-500",
  }

  const availableCount = staff.filter((s) => s.status === "available").length

  return (
    <GlassCard className="p-4">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-white/60">
          {title}
        </h3>
        <span className="text-xs text-emerald-400">
          {availableCount} available
        </span>
      </div>

      <div className="grid gap-2">
        {staff.map((member) => {
          const Icon = roleIcons[member.role]

          return (
            <div
              key={member.id}
              className={cn(
                "flex items-center justify-between rounded-lg bg-white/5 p-3 transition-colors hover:bg-white/10",
                member.status === "available" && "cursor-pointer"
              )}
            >
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10">
                    <Icon className="h-4 w-4 text-white/70" />
                  </div>
                  <div
                    className={cn(
                      "absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-card",
                      statusColors[member.status]
                    )}
                  />
                </div>
                <div>
                  <p className="text-sm font-medium text-white">{member.name}</p>
                  <p className="text-xs text-white/50">
                    {member.specialty || member.role.charAt(0).toUpperCase() + member.role.slice(1)}
                  </p>
                </div>
              </div>

              <div className="text-right">
                {member.currentPatient ? (
                  <span className="text-xs text-amber-400">
                    With patient
                  </span>
                ) : member.status === "available" ? (
                  <span className="text-xs text-emerald-400">Available</span>
                ) : member.status === "on-break" ? (
                  <span className="text-xs text-blue-400">On break</span>
                ) : (
                  <span className="text-xs text-white/40">Off duty</span>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </GlassCard>
  )
}
