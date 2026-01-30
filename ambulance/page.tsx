"use client"

import { useState, useEffect } from "react"
import { EmergencyHeader } from "@/components/emergency/emergency-header"
import { NavigationHUD } from "@/components/ambulance/navigation-hud"
import { PatientVitals } from "@/components/ambulance/patient-vitals"
import { RouteSteps } from "@/components/ambulance/route-steps"
import { GlassCard } from "@/components/emergency/glass-card"
import { cn } from "@/lib/utils"
import {
  Phone,
  MessageSquare,
  Volume2,
  Mic,
  AlertTriangle,
  Building2,
  Clock,
  MapPin,
  Siren,
  Radio,
  User,
  FileText,
} from "lucide-react"

const mockRouteSteps = [
  {
    id: "1",
    instruction: "Head north on Main Street",
    distance: "0.3 km",
    direction: "straight" as const,
  },
  {
    id: "2",
    instruction: "Turn right onto 5th Avenue",
    distance: "0.5 km",
    direction: "right" as const,
  },
  {
    id: "3",
    instruction: "Continue straight",
    distance: "0.8 km",
    direction: "straight" as const,
  },
  {
    id: "4",
    instruction: "Turn left onto Oak Street",
    distance: "0.2 km",
    direction: "left" as const,
  },
  {
    id: "5",
    instruction: "Arrive at destination",
    distance: "50 m",
    direction: "straight" as const,
  },
]

export default function AmbulancePage() {
  const [speed, setSpeed] = useState(45)
  const [heading, setHeading] = useState(0)
  const [eta, setEta] = useState(4)
  const [distance, setDistance] = useState(1.8)
  const [currentStep, setCurrentStep] = useState(1)
  const [sirenActive, setSirenActive] = useState(true)

  // Simulate movement
  useEffect(() => {
    const interval = setInterval(() => {
      setSpeed((prev) => Math.max(0, prev + Math.floor(Math.random() * 10) - 5))
      setHeading((prev) => (prev + Math.random() * 2 - 1 + 360) % 360)
      setDistance((prev) => Math.max(0.1, prev - 0.02))
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-background">
      <EmergencyHeader currentView="ambulance" />

      <main className="mx-auto max-w-7xl px-4 pb-8 pt-24">
        {/* Top Status Bar */}
        <GlassCard className="mb-6 p-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/20">
                <Siren className={cn("h-6 w-6 text-emerald-400", sirenActive && "animate-pulse")} />
              </div>
              <div>
                <h1 className="text-lg font-bold text-white">MEDIC-01</h1>
                <p className="text-sm text-white/60">Advanced Life Support Unit</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setSirenActive(!sirenActive)}
                className={cn(
                  "flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors",
                  sirenActive
                    ? "bg-red-500/20 text-red-400"
                    : "bg-white/10 text-white/70"
                )}
              >
                <Siren className="h-4 w-4" />
                {sirenActive ? "Siren Active" : "Siren Off"}
              </button>
              <div className="flex items-center gap-2 rounded-lg bg-emerald-500/10 px-3 py-2">
                <Radio className="h-4 w-4 animate-pulse text-emerald-400" />
                <span className="text-sm text-emerald-400">Connected</span>
              </div>
            </div>
          </div>
        </GlassCard>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Navigation Area */}
          <div className="lg:col-span-2 space-y-6">
            {/* Navigation HUD */}
            <NavigationHUD
              speed={speed}
              heading={heading}
              eta={eta}
              distance={distance}
              nextTurn={{
                direction: "right",
                distance: 350,
                street: "5th Avenue",
              }}
            />

            {/* Incident Details */}
            <GlassCard className="p-4">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-white/60">
                  Active Incident
                </h3>
                <span className="rounded-full bg-red-500/20 px-3 py-1 text-xs font-medium text-red-400">
                  PRIORITY 1
                </span>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="mt-0.5 h-5 w-5 text-red-400" />
                    <div>
                      <p className="text-sm text-white/60">Incident Type</p>
                      <p className="font-medium text-white">
                        Vehicle Collision - Multiple Injuries
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 text-emerald-400" />
                    <div>
                      <p className="text-sm text-white/60">Location</p>
                      <p className="font-medium text-white">5th Ave & Main Street</p>
                      <p className="text-xs text-white/40">40.7128°N, 74.0060°W</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <User className="mt-0.5 h-5 w-5 text-blue-400" />
                    <div>
                      <p className="text-sm text-white/60">Reported By</p>
                      <p className="font-medium text-white">Bystander - John D.</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 text-amber-400" />
                    <div>
                      <p className="text-sm text-white/60">Dispatch Time</p>
                      <p className="font-medium text-white">14:32:15</p>
                      <p className="text-xs text-white/40">2 minutes ago</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Building2 className="mt-0.5 h-5 w-5 text-purple-400" />
                    <div>
                      <p className="text-sm text-white/60">Target Hospital</p>
                      <p className="font-medium text-white">City General Hospital</p>
                      <p className="text-xs text-white/40">ER notified - 8 beds available</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <FileText className="mt-0.5 h-5 w-5 text-cyan-400" />
                    <div>
                      <p className="text-sm text-white/60">Notes</p>
                      <p className="text-sm text-white/70">
                        2 patients, 1 conscious, possible head injury
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="mt-4 flex flex-wrap gap-2 border-t border-white/10 pt-4">
                <button className="flex items-center gap-2 rounded-lg bg-white/10 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-white/15">
                  <Phone className="h-4 w-4" />
                  Call Dispatch
                </button>
                <button className="flex items-center gap-2 rounded-lg bg-white/10 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-white/15">
                  <MessageSquare className="h-4 w-4" />
                  Message
                </button>
                <button className="flex items-center gap-2 rounded-lg bg-white/10 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-white/15">
                  <Volume2 className="h-4 w-4" />
                  Voice Nav
                </button>
                <button className="flex items-center gap-2 rounded-lg bg-white/10 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-white/15">
                  <Mic className="h-4 w-4" />
                  Voice Report
                </button>
              </div>
            </GlassCard>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Patient Vitals (when monitoring) */}
            <PatientVitals
              heartRate={82}
              bloodPressureSys={125}
              bloodPressureDia={82}
              oxygenSat={97}
              temperature={37.4}
              isConnected={true}
            />

            {/* Route Steps */}
            <RouteSteps steps={mockRouteSteps} currentStepIndex={currentStep} />

            {/* Hospital Prep Status */}
            <GlassCard className="p-4">
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/60">
                Hospital Status
              </h3>

              <div className="space-y-3">
                <div className="flex items-center justify-between rounded-lg bg-emerald-500/10 p-3">
                  <span className="text-sm text-white/70">ER Notified</span>
                  <span className="text-sm font-medium text-emerald-400">Confirmed</span>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-emerald-500/10 p-3">
                  <span className="text-sm text-white/70">Trauma Team</span>
                  <span className="text-sm font-medium text-emerald-400">Standing By</span>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-amber-500/10 p-3">
                  <span className="text-sm text-white/70">CT Scanner</span>
                  <span className="text-sm font-medium text-amber-400">Preparing</span>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-white/5 p-3">
                  <span className="text-sm text-white/70">Blood Bank</span>
                  <span className="text-sm font-medium text-white/60">On Standby</span>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </main>
    </div>
  )
}
