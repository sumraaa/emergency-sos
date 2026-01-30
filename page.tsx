"use client"

import { useState, useCallback, useEffect } from "react"
import { EmergencyHeader } from "@/components/emergency/emergency-header"
import { SOSButton } from "@/components/emergency/sos-button"
import { EmergencyMap } from "@/components/emergency/emergency-map"
import { GlassCard } from "@/components/emergency/glass-card"
import { ETADisplay } from "@/components/emergency/eta-display"
import { AmbulanceCard } from "@/components/emergency/ambulance-card"
import { HospitalCard } from "@/components/emergency/hospital-card"
import { FirstAidCards } from "@/components/emergency/first-aid-cards"
import { StatusIndicator } from "@/components/emergency/status-indicator"
import { LiveTracker } from "@/components/emergency/live-tracker"
import { HeartbeatMonitor } from "@/components/emergency/heartbeat-monitor"
import { useGeolocation } from "@/hooks/use-geolocation"
import {
  type Hospital,
  type Ambulance,
  generateMockHospitals,
  generateMockAmbulances,
} from "@/lib/emergency-types"
import {
  MapPin,
  Phone,
  MessageSquare,
  Share2,
  Volume2,
  Mic,
  Clock,
  Navigation,
  AlertCircle,
} from "lucide-react"

export default function EmergencyPage() {
  const [isEmergencyActive, setIsEmergencyActive] = useState(false)
  const [hospitals, setHospitals] = useState<Hospital[]>([])
  const [ambulances, setAmbulances] = useState<Ambulance[]>([])
  const [assignedAmbulance, setAssignedAmbulance] = useState<Ambulance | null>(null)
  const [targetHospital, setTargetHospital] = useState<Hospital | null>(null)
  const [statusMessage, setStatusMessage] = useState("Ready for emergency")

  const { location, error, isLoading, requestLocation, startTracking, stopTracking } =
    useGeolocation()

  const handleSOSActivate = useCallback(async () => {
    if (isEmergencyActive) return

    setStatusMessage("Acquiring GPS location...")
    const loc = await requestLocation()

    if (loc) {
      setStatusMessage("Locating nearest responders...")

      // Generate mock data based on user location
      const nearbyHospitals = generateMockHospitals(loc.latitude, loc.longitude)
      const nearbyAmbulances = generateMockAmbulances(loc.latitude, loc.longitude)

      setHospitals(nearbyHospitals)
      setAmbulances(nearbyAmbulances)

      // Simulate dispatch process
      setTimeout(() => {
        setStatusMessage("Dispatching nearest ambulance...")
        const nearest = nearbyAmbulances.sort((a, b) => a.eta - b.eta)[0]
        setAssignedAmbulance(nearest)
        setTargetHospital(nearbyHospitals[0])

        setTimeout(() => {
          setIsEmergencyActive(true)
          setStatusMessage("Help is on the way!")
          startTracking()
        }, 1000)
      }, 1500)
    }
  }, [isEmergencyActive, requestLocation, startTracking])

  const handleCancelEmergency = useCallback(() => {
    setIsEmergencyActive(false)
    setAssignedAmbulance(null)
    setTargetHospital(null)
    setHospitals([])
    setAmbulances([])
    setStatusMessage("Ready for emergency")
    stopTracking()
  }, [stopTracking])

  // Update ambulance position simulation
  useEffect(() => {
    if (!isEmergencyActive || !assignedAmbulance || !location) return

    const interval = setInterval(() => {
      setAssignedAmbulance((prev) => {
        if (!prev) return prev
        // Simulate ambulance moving closer
        const step = 0.0005
        const newLat = prev.latitude + (location.latitude - prev.latitude) * 0.05
        const newLng = prev.longitude + (location.longitude - prev.longitude) * 0.05
        const newEta = Math.max(0.5, prev.eta - 0.1)

        return {
          ...prev,
          latitude: newLat,
          longitude: newLng,
          eta: newEta,
          status: "en-route" as const,
        }
      })
    }, 3000)

    return () => clearInterval(interval)
  }, [isEmergencyActive, assignedAmbulance, location])

  return (
    <div className="min-h-screen bg-background">
      <EmergencyHeader currentView="victim" />

      <main className="mx-auto max-w-7xl px-4 pb-8 pt-24">
        {/* Status Bar */}
        <GlassCard className="mb-6 p-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <StatusIndicator
                status={isEmergencyActive ? "active" : isLoading ? "warning" : "idle"}
                label={statusMessage}
              />
            </div>
            <div className="flex items-center gap-2">
              {location && (
                <div className="flex items-center gap-2 rounded-lg bg-white/5 px-3 py-1.5">
                  <MapPin className="h-4 w-4 text-emerald-400" />
                  <span className="text-xs text-white/70">
                    {location.accuracy.toFixed(0)}m accuracy
                  </span>
                </div>
              )}
              {error && (
                <div className="flex items-center gap-2 rounded-lg bg-red-500/10 px-3 py-1.5">
                  <AlertCircle className="h-4 w-4 text-red-400" />
                  <span className="text-xs text-red-400">{error}</span>
                </div>
              )}
            </div>
          </div>
        </GlassCard>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main SOS Area */}
          <div className="lg:col-span-2">
            {!isEmergencyActive ? (
              <GlassCard className="flex min-h-[500px] flex-col items-center justify-center p-8">
                <div className="mb-8 text-center">
                  <h2 className="text-2xl font-bold text-white">Emergency Assistance</h2>
                  <p className="mt-2 text-white/60">
                    Press the SOS button to request immediate help
                  </p>
                </div>

                <SOSButton
                  onActivate={handleSOSActivate}
                  isActive={isEmergencyActive}
                  isLoading={isLoading}
                />

                <div className="mt-8 flex items-center gap-4">
                  <button className="flex items-center gap-2 rounded-lg bg-white/5 px-4 py-2 text-sm text-white/70 transition-colors hover:bg-white/10">
                    <Mic className="h-4 w-4" />
                    Voice Activate
                  </button>
                  <button className="flex items-center gap-2 rounded-lg bg-white/5 px-4 py-2 text-sm text-white/70 transition-colors hover:bg-white/10">
                    <Phone className="h-4 w-4" />
                    Call 911
                  </button>
                </div>

                {/* Location preview */}
                {location && (
                  <div className="mt-8 w-full max-w-md rounded-xl bg-white/5 p-4">
                    <div className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-5 w-5 text-emerald-400" />
                      <div>
                        <p className="text-sm font-medium text-white">Your Location</p>
                        <p className="mt-1 text-xs text-white/60">
                          {location.address || `${location.latitude.toFixed(6)}, ${location.longitude.toFixed(6)}`}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </GlassCard>
            ) : (
              <>
                {/* Active Emergency - Map View */}
                <EmergencyMap
                  userLocation={location}
                  hospitals={hospitals}
                  ambulances={ambulances}
                  selectedHospital={targetHospital}
                  assignedAmbulance={assignedAmbulance}
                  className="mb-6"
                />

                {/* ETA Cards */}
                <div className="mb-6 grid gap-4 sm:grid-cols-2">
                  {assignedAmbulance && (
                    <ETADisplay
                      eta={assignedAmbulance.eta}
                      label="Ambulance Arrival"
                      isActive={true}
                      variant="ambulance"
                    />
                  )}
                  {targetHospital && (
                    <ETADisplay
                      eta={targetHospital.eta}
                      label="Hospital ETA"
                      isActive={true}
                      variant="hospital"
                    />
                  )}
                </div>

                {/* Quick Actions */}
                <GlassCard className="p-4">
                  <div className="flex flex-wrap gap-3">
                    <button className="flex items-center gap-2 rounded-lg bg-white/10 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-white/15">
                      <Phone className="h-4 w-4" />
                      Call Ambulance
                    </button>
                    <button className="flex items-center gap-2 rounded-lg bg-white/10 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-white/15">
                      <MessageSquare className="h-4 w-4" />
                      Chat with Dispatcher
                    </button>
                    <button className="flex items-center gap-2 rounded-lg bg-white/10 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-white/15">
                      <Share2 className="h-4 w-4" />
                      Share Location
                    </button>
                    <button className="flex items-center gap-2 rounded-lg bg-white/10 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-white/15">
                      <Volume2 className="h-4 w-4" />
                      AI Assistant
                    </button>
                    <button
                      onClick={handleCancelEmergency}
                      className="flex items-center gap-2 rounded-lg bg-red-500/20 px-4 py-2 text-sm font-medium text-red-400 transition-colors hover:bg-red-500/30"
                    >
                      Cancel Emergency
                    </button>
                  </div>
                </GlassCard>
              </>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {isEmergencyActive ? (
              <>
                {/* Live Tracker */}
                {assignedAmbulance && (
                  <LiveTracker
                    ambulanceId={assignedAmbulance.id}
                    ambulanceCallSign={assignedAmbulance.callSign}
                    eta={assignedAmbulance.eta}
                    distance={assignedAmbulance.eta * 0.8}
                    speed={Math.round(45 + Math.random() * 20)}
                    isConnected={true}
                  />
                )}

                {/* Vitals Monitor */}
                <div>
                  <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white/60">
                    System Vitals
                  </h3>
                  <GlassCard className="p-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-white/60">Connection Status</span>
                      <span className="text-xs text-emerald-400">Active</span>
                    </div>
                    <HeartbeatMonitor bpm={72} isActive={true} color="green" />
                  </GlassCard>
                </div>

                {/* Assigned Ambulance */}
                {assignedAmbulance && (
                  <div>
                    <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white/60">
                      Assigned Unit
                    </h3>
                    <AmbulanceCard ambulance={assignedAmbulance} isAssigned />
                  </div>
                )}

                {/* Target Hospital */}
                {targetHospital && (
                  <div>
                    <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white/60">
                      Destination Hospital
                    </h3>
                    <HospitalCard hospital={targetHospital} isTarget />
                  </div>
                )}

                {/* First Aid */}
                <FirstAidCards />

                {/* Live Updates */}
                <GlassCard className="p-4">
                  <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white/60">
                    Live Updates
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="mt-1 h-2 w-2 rounded-full bg-emerald-500" />
                      <div>
                        <p className="text-sm text-white">Ambulance dispatched</p>
                        <p className="text-xs text-white/40">Just now</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="mt-1 h-2 w-2 rounded-full bg-blue-500" />
                      <div>
                        <p className="text-sm text-white">Hospital notified</p>
                        <p className="text-xs text-white/40">30 seconds ago</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="mt-1 h-2 w-2 rounded-full bg-amber-500" />
                      <div>
                        <p className="text-sm text-white">Emergency contacts alerted</p>
                        <p className="text-xs text-white/40">1 minute ago</p>
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </>
            ) : (
              <>
                {/* Quick Info */}
                <GlassCard className="p-4">
                  <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/60">
                    How It Works
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-red-500/20">
                        <span className="text-sm font-bold text-red-400">1</span>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white">Press SOS</p>
                        <p className="text-xs text-white/60">
                          One tap triggers the emergency response
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500/20">
                        <span className="text-sm font-bold text-emerald-400">2</span>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white">Auto-Location</p>
                        <p className="text-xs text-white/60">
                          GPS pinpoints your exact location
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-500/20">
                        <span className="text-sm font-bold text-blue-400">3</span>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white">AI Dispatch</p>
                        <p className="text-xs text-white/60">
                          Nearest ambulance is dispatched instantly
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-purple-500/20">
                        <span className="text-sm font-bold text-purple-400">4</span>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white">Track & Guide</p>
                        <p className="text-xs text-white/60">
                          Real-time tracking and first aid guidance
                        </p>
                      </div>
                    </div>
                  </div>
                </GlassCard>

                {/* System Stats */}
                <GlassCard className="p-4">
                  <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/60">
                    System Status
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-lg bg-white/5 p-3 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <Navigation className="h-4 w-4 text-emerald-400" />
                        <span className="text-2xl font-bold text-white">12</span>
                      </div>
                      <p className="mt-1 text-xs text-white/60">Active Units</p>
                    </div>
                    <div className="rounded-lg bg-white/5 p-3 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <Clock className="h-4 w-4 text-blue-400" />
                        <span className="text-2xl font-bold text-white">3.2</span>
                      </div>
                      <p className="mt-1 text-xs text-white/60">Avg Response (min)</p>
                    </div>
                  </div>
                </GlassCard>

                {/* Emergency Contacts */}
                <GlassCard className="p-4">
                  <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/60">
                    Emergency Contacts
                  </h3>
                  <div className="space-y-2">
                    <button className="flex w-full items-center gap-3 rounded-lg bg-white/5 p-3 text-left transition-colors hover:bg-white/10">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-500/20">
                        <Phone className="h-5 w-5 text-red-400" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white">Emergency Services</p>
                        <p className="text-xs text-white/60">911</p>
                      </div>
                    </button>
                    <button className="flex w-full items-center gap-3 rounded-lg bg-white/5 p-3 text-left transition-colors hover:bg-white/10">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-500/20">
                        <Phone className="h-5 w-5 text-blue-400" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white">Poison Control</p>
                        <p className="text-xs text-white/60">1-800-222-1222</p>
                      </div>
                    </button>
                  </div>
                </GlassCard>
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
