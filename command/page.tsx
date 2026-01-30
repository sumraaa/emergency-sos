"use client"

import { useState, useEffect } from "react"
import { EmergencyHeader } from "@/components/emergency/emergency-header"
import { CommandMap } from "@/components/command/command-map"
import { StatsGrid, StatCard } from "@/components/command/stats-grid"
import { IncidentList } from "@/components/command/incident-list"
import { FleetStatus } from "@/components/command/fleet-status"
import { AnalyticsChart } from "@/components/command/analytics-chart"
import { GlassCard } from "@/components/emergency/glass-card"
import {
  AlertTriangle,
  Truck,
  Building2,
  Clock,
  Activity,
  Radio,
  Bell,
  Settings,
  Maximize2,
} from "lucide-react"

// Mock data for demonstration
const mockIncidents = [
  {
    id: "1",
    type: "critical" as const,
    description: "Vehicle Collision - Multiple Injuries",
    location: "5th Ave & Main St",
    time: "2 min ago",
    assignedUnit: "MEDIC-01",
    eta: 3,
    status: "en-route" as const,
  },
  {
    id: "2",
    type: "serious" as const,
    description: "Cardiac Arrest - Elderly Patient",
    location: "123 Oak Street",
    time: "5 min ago",
    assignedUnit: "RESCUE-07",
    eta: 4,
    status: "en-route" as const,
  },
  {
    id: "3",
    type: "minor" as const,
    description: "Fall Injury - Conscious",
    location: "Central Park West",
    time: "8 min ago",
    status: "pending" as const,
  },
  {
    id: "4",
    type: "serious" as const,
    description: "Breathing Difficulty",
    location: "456 Elm Avenue",
    time: "12 min ago",
    assignedUnit: "MEDIC-15",
    status: "on-scene" as const,
  },
]

const mockUnits = [
  {
    id: "1",
    callSign: "MEDIC-01",
    status: "en-route" as const,
    battery: 85,
    signal: 92,
    location: "Sector A-3",
  },
  {
    id: "2",
    callSign: "RESCUE-07",
    status: "en-route" as const,
    battery: 72,
    signal: 88,
    location: "Sector B-1",
  },
  {
    id: "3",
    callSign: "MEDIC-15",
    status: "on-scene" as const,
    battery: 45,
    signal: 76,
    location: "Sector C-2",
  },
  {
    id: "4",
    callSign: "MEDIC-03",
    status: "available" as const,
    battery: 100,
    signal: 95,
    location: "Base Station",
  },
  {
    id: "5",
    callSign: "RESCUE-12",
    status: "available" as const,
    battery: 90,
    signal: 91,
    location: "Sector A-1",
  },
  {
    id: "6",
    callSign: "MEDIC-08",
    status: "offline" as const,
    battery: 15,
    signal: 0,
    location: "Maintenance",
  },
]

const mockChartData = [
  { time: "00:00", incidents: 2, responseTime: 4.5 },
  { time: "04:00", incidents: 1, responseTime: 3.2 },
  { time: "08:00", incidents: 5, responseTime: 5.1 },
  { time: "12:00", incidents: 8, responseTime: 4.8 },
  { time: "16:00", incidents: 12, responseTime: 6.2 },
  { time: "20:00", incidents: 7, responseTime: 4.1 },
  { time: "Now", incidents: 4, responseTime: 3.8 },
]

const mockMarkers = [
  { id: "e1", type: "emergency" as const, lat: 40.7148, lng: -74.008, label: "INC-001" },
  { id: "e2", type: "emergency" as const, lat: 40.7108, lng: -74.002, label: "INC-002" },
  { id: "a1", type: "ambulance" as const, lat: 40.7138, lng: -74.01, label: "MEDIC-01", status: "en-route" },
  { id: "a2", type: "ambulance" as const, lat: 40.7098, lng: -74.004, label: "RESCUE-07", status: "en-route" },
  { id: "a3", type: "ambulance" as const, lat: 40.7168, lng: -74.012, label: "MEDIC-03", status: "available" },
  { id: "h1", type: "hospital" as const, lat: 40.7188, lng: -74.002, label: "City General" },
  { id: "h2", type: "hospital" as const, lat: 40.7068, lng: -74.015, label: "St. Mary's" },
]

export default function CommandCenterPage() {
  const [selectedIncident, setSelectedIncident] = useState<string | undefined>()
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-background">
      <EmergencyHeader currentView="command" />

      <main className="mx-auto max-w-[1600px] px-4 pb-8 pt-24">
        {/* Top Bar */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white">AI Command Center</h1>
            <p className="text-sm text-white/60">
              Real-time emergency monitoring and dispatch control
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 rounded-lg bg-white/5 px-4 py-2">
              <Activity className="h-4 w-4 animate-pulse text-emerald-400" />
              <span className="text-sm text-white/70">Live</span>
            </div>
            <div className="rounded-lg bg-white/5 px-4 py-2">
              <span className="font-mono text-sm text-white">
                {currentTime.toLocaleTimeString()}
              </span>
            </div>
            <button className="rounded-lg bg-white/5 p-2 text-white/70 transition-colors hover:bg-white/10 hover:text-white">
              <Bell className="h-5 w-5" />
            </button>
            <button className="rounded-lg bg-white/5 p-2 text-white/70 transition-colors hover:bg-white/10 hover:text-white">
              <Settings className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <StatsGrid className="mb-6">
          <StatCard
            title="Active Incidents"
            value={mockIncidents.length}
            subtitle="4 critical priority"
            icon={AlertTriangle}
            iconColor="text-red-400"
            glowColor="emergency"
            trend="up"
            trendValue="+2 from yesterday"
          />
          <StatCard
            title="Units Deployed"
            value={`${mockUnits.filter((u) => u.status !== "available" && u.status !== "offline").length}/${mockUnits.length}`}
            subtitle="3 en-route, 1 on-scene"
            icon={Truck}
            iconColor="text-emerald-400"
            glowColor="success"
          />
          <StatCard
            title="Avg Response Time"
            value="3.8 min"
            subtitle="Target: < 5 min"
            icon={Clock}
            iconColor="text-blue-400"
            glowColor="accent"
            trend="down"
            trendValue="0.5 min faster"
          />
          <StatCard
            title="Hospital Capacity"
            value="78%"
            subtitle="12 ER beds available"
            icon={Building2}
            iconColor="text-purple-400"
            glowColor="primary"
            trend="neutral"
            trendValue="Stable"
          />
        </StatsGrid>

        {/* Main Content Grid */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Map - 2 columns */}
          <div className="lg:col-span-2">
            <div className="relative">
              <CommandMap markers={mockMarkers} />
              <button className="absolute right-4 top-4 rounded-lg bg-black/50 p-2 text-white/70 transition-colors hover:bg-black/70 hover:text-white">
                <Maximize2 className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <IncidentList
              incidents={mockIncidents}
              selectedId={selectedIncident}
              onSelectIncident={(incident) => setSelectedIncident(incident.id)}
            />
          </div>
        </div>

        {/* Bottom Grid */}
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <FleetStatus units={mockUnits} />
          <AnalyticsChart data={mockChartData} title="24-Hour Activity" />
        </div>

        {/* Quick Actions */}
        <GlassCard className="mt-6 p-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Radio className="h-5 w-5 animate-pulse text-emerald-400" />
              <span className="text-sm font-medium text-white">Command Actions</span>
            </div>
            <div className="flex flex-wrap gap-2">
              <button className="rounded-lg bg-red-500/20 px-4 py-2 text-sm font-medium text-red-400 transition-colors hover:bg-red-500/30">
                Mass Alert
              </button>
              <button className="rounded-lg bg-amber-500/20 px-4 py-2 text-sm font-medium text-amber-400 transition-colors hover:bg-amber-500/30">
                Traffic Override
              </button>
              <button className="rounded-lg bg-blue-500/20 px-4 py-2 text-sm font-medium text-blue-400 transition-colors hover:bg-blue-500/30">
                Hospital Notify
              </button>
              <button className="rounded-lg bg-emerald-500/20 px-4 py-2 text-sm font-medium text-emerald-400 transition-colors hover:bg-emerald-500/30">
                Dispatch Unit
              </button>
              <button className="rounded-lg bg-purple-500/20 px-4 py-2 text-sm font-medium text-purple-400 transition-colors hover:bg-purple-500/30">
                AI Prediction
              </button>
            </div>
          </div>
        </GlassCard>
      </main>
    </div>
  )
}
