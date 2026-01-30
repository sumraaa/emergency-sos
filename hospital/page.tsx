"use client"

import { useState, useEffect } from "react"
import { EmergencyHeader } from "@/components/emergency/emergency-header"
import { IncomingPatientCard } from "@/components/hospital/incoming-patient-card"
import { CapacityMeter } from "@/components/hospital/capacity-meter"
import { StaffGrid } from "@/components/hospital/staff-grid"
import { PrepTimeline } from "@/components/hospital/prep-timeline"
import { GlassCard } from "@/components/emergency/glass-card"
import { StatCard, StatsGrid } from "@/components/command/stats-grid"
import {
  Building2,
  Users,
  Bed,
  Activity,
  Bell,
  Settings,
  Clock,
  AlertTriangle,
  Stethoscope,
  Truck,
} from "lucide-react"

const mockIncomingPatients = [
  {
    id: "1",
    ambulanceId: "MEDIC-01",
    eta: 3,
    priority: "critical" as const,
    condition: "Vehicle Collision - Head Trauma",
    age: 34,
    gender: "Male",
    vitals: {
      heartRate: 112,
      bloodPressure: "90/60",
      oxygenSat: 94,
    },
    triageCategory: "Immediate (Red)",
    assignedDoctor: "Chen",
    assignedBay: "1",
  },
  {
    id: "2",
    ambulanceId: "RESCUE-07",
    eta: 5,
    priority: "serious" as const,
    condition: "Cardiac Symptoms - Chest Pain",
    age: 58,
    gender: "Female",
    vitals: {
      heartRate: 98,
      bloodPressure: "145/90",
      oxygenSat: 96,
    },
    triageCategory: "Urgent (Yellow)",
  },
  {
    id: "3",
    ambulanceId: "MEDIC-15",
    eta: 12,
    priority: "stable" as const,
    condition: "Fall Injury - Suspected Fracture",
    age: 45,
    gender: "Male",
    vitals: {
      heartRate: 76,
      bloodPressure: "130/85",
      oxygenSat: 99,
    },
    triageCategory: "Delayed (Green)",
  },
]

const mockCapacityData = [
  { name: "Emergency Beds", used: 18, total: 24, color: "#ef4444" },
  { name: "ICU Beds", used: 8, total: 12, color: "#f59e0b" },
  { name: "Operating Rooms", used: 3, total: 6, color: "#3b82f6" },
  { name: "General Ward", used: 156, total: 200, color: "#22c55e" },
]

const mockStaff = [
  {
    id: "1",
    name: "Dr. Sarah Chen",
    role: "doctor" as const,
    specialty: "Emergency Medicine",
    status: "busy" as const,
    currentPatient: "Bay 1",
  },
  {
    id: "2",
    name: "Dr. James Wilson",
    role: "doctor" as const,
    specialty: "Trauma Surgery",
    status: "available" as const,
  },
  {
    id: "3",
    name: "Dr. Maria Garcia",
    role: "doctor" as const,
    specialty: "Cardiology",
    status: "available" as const,
  },
  {
    id: "4",
    name: "Nurse Emma Thompson",
    role: "nurse" as const,
    status: "busy" as const,
    currentPatient: "Bay 3",
  },
  {
    id: "5",
    name: "Nurse Robert Kim",
    role: "nurse" as const,
    status: "available" as const,
  },
  {
    id: "6",
    name: "Nurse Lisa Patel",
    role: "nurse" as const,
    status: "on-break" as const,
  },
]

const mockPrepSteps = [
  {
    id: "1",
    name: "ER Bay Prepared",
    status: "completed" as const,
    time: "2:34 PM",
    assignee: "Nurse Thompson",
  },
  {
    id: "2",
    name: "Trauma Team Assembled",
    status: "completed" as const,
    time: "2:35 PM",
    assignee: "Dr. Chen",
  },
  {
    id: "3",
    name: "CT Scanner Reserved",
    status: "in-progress" as const,
    assignee: "Radiology",
  },
  {
    id: "4",
    name: "Blood Bank Notified",
    status: "completed" as const,
    time: "2:36 PM",
  },
  {
    id: "5",
    name: "Neurology Consult",
    status: "pending" as const,
    assignee: "Dr. Patel",
  },
  {
    id: "6",
    name: "OR Standby",
    status: "pending" as const,
  },
]

export default function HospitalPage() {
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-background">
      <EmergencyHeader currentView="hospital" />

      <main className="mx-auto max-w-[1600px] px-4 pb-8 pt-24">
        {/* Top Bar */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/20">
              <Building2 className="h-6 w-6 text-blue-400" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">
                City General Hospital
              </h1>
              <p className="text-sm text-white/60">
                Emergency Department Console
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 rounded-lg bg-red-500/10 px-4 py-2">
              <AlertTriangle className="h-4 w-4 animate-pulse text-red-400" />
              <span className="text-sm font-medium text-red-400">
                3 Incoming
              </span>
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
            title="Incoming Patients"
            value={mockIncomingPatients.length}
            subtitle="1 critical, 1 serious"
            icon={Truck}
            iconColor="text-red-400"
            glowColor="emergency"
          />
          <StatCard
            title="ER Capacity"
            value="75%"
            subtitle="6 beds available"
            icon={Bed}
            iconColor="text-amber-400"
            glowColor="primary"
          />
          <StatCard
            title="Staff On-Duty"
            value={mockStaff.filter((s) => s.status !== "off-duty").length}
            subtitle="3 doctors, 3 nurses"
            icon={Users}
            iconColor="text-blue-400"
            glowColor="accent"
          />
          <StatCard
            title="Avg Wait Time"
            value="12 min"
            subtitle="Target: < 15 min"
            icon={Clock}
            iconColor="text-emerald-400"
            glowColor="success"
          />
        </StatsGrid>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Content - 2 columns */}
          <div className="lg:col-span-2 space-y-6">
            {/* Incoming Patients */}
            <div>
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-white">
                  Incoming Patients
                </h2>
                <div className="flex items-center gap-2">
                  <Activity className="h-4 w-4 animate-pulse text-emerald-400" />
                  <span className="text-sm text-white/60">Live Tracking</span>
                </div>
              </div>

              <div className="space-y-4">
                {mockIncomingPatients.map((patient) => (
                  <IncomingPatientCard key={patient.id} patient={patient} />
                ))}
              </div>
            </div>

            {/* Preparation Timeline */}
            <PrepTimeline steps={mockPrepSteps} patientEta={3} />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Capacity Meter */}
            <CapacityMeter data={mockCapacityData} title="Department Capacity" />

            {/* Staff Grid */}
            <StaffGrid staff={mockStaff} title="Emergency Team" />

            {/* Quick Actions */}
            <GlassCard className="p-4">
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/60">
                Quick Actions
              </h3>
              <div className="grid gap-2">
                <button className="flex items-center gap-3 rounded-lg bg-red-500/10 p-3 text-left transition-colors hover:bg-red-500/20">
                  <AlertTriangle className="h-5 w-5 text-red-400" />
                  <div>
                    <p className="text-sm font-medium text-white">
                      Code Red Alert
                    </p>
                    <p className="text-xs text-white/50">
                      Mass casualty protocol
                    </p>
                  </div>
                </button>
                <button className="flex items-center gap-3 rounded-lg bg-amber-500/10 p-3 text-left transition-colors hover:bg-amber-500/20">
                  <Bed className="h-5 w-5 text-amber-400" />
                  <div>
                    <p className="text-sm font-medium text-white">
                      Divert Status
                    </p>
                    <p className="text-xs text-white/50">
                      Manage patient flow
                    </p>
                  </div>
                </button>
                <button className="flex items-center gap-3 rounded-lg bg-blue-500/10 p-3 text-left transition-colors hover:bg-blue-500/20">
                  <Stethoscope className="h-5 w-5 text-blue-400" />
                  <div>
                    <p className="text-sm font-medium text-white">
                      Call Specialist
                    </p>
                    <p className="text-xs text-white/50">
                      Request on-call consult
                    </p>
                  </div>
                </button>
                <button className="flex items-center gap-3 rounded-lg bg-emerald-500/10 p-3 text-left transition-colors hover:bg-emerald-500/20">
                  <Users className="h-5 w-5 text-emerald-400" />
                  <div>
                    <p className="text-sm font-medium text-white">
                      Staff Override
                    </p>
                    <p className="text-xs text-white/50">
                      Emergency staffing
                    </p>
                  </div>
                </button>
              </div>
            </GlassCard>
          </div>
        </div>
      </main>
    </div>
  )
}
