"use client"

import { useState, useEffect } from "react"
import { GlassCard } from "./glass-card"
import { cn } from "@/lib/utils"
import {
  Activity,
  Navigation,
  Clock,
  MapPin,
  Phone,
  Radio,
  Wifi,
  Signal,
  Battery,
  ChevronRight,
} from "lucide-react"

interface LiveTrackerProps {
  ambulanceId: string
  ambulanceCallSign: string
  eta: number
  distance: number
  speed: number
  isConnected?: boolean
  className?: string
}

export function LiveTracker({
  ambulanceId,
  ambulanceCallSign,
  eta,
  distance,
  speed,
  isConnected = true,
  className,
}: LiveTrackerProps) {
  const [elapsedTime, setElapsedTime] = useState(0)
  const [signalStrength, setSignalStrength] = useState(4)
  const [lastUpdate, setLastUpdate] = useState(new Date())

  // Simulate elapsed time
  useEffect(() => {
    const interval = setInterval(() => {
      setElapsedTime((prev) => prev + 1)
      setLastUpdate(new Date())
      // Simulate signal fluctuation
      setSignalStrength(Math.floor(Math.random() * 2) + 3)
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  return (
    <GlassCard variant="elevated" className={cn("p-0 overflow-hidden", className)}>
      {/* Header with live indicator */}
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/20">
              <Navigation className="h-5 w-5 text-emerald-400" />
            </div>
            {isConnected && (
              <div className="absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-card bg-emerald-500 animate-pulse" />
            )}
          </div>
          <div>
            <h3 className="font-semibold text-white">{ambulanceCallSign}</h3>
            <p className="text-xs text-white/50">Unit ID: {ambulanceId}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className={cn(
                  "h-3 w-1 rounded-full transition-colors",
                  i < signalStrength ? "bg-emerald-400" : "bg-white/20"
                )}
                style={{ height: `${8 + i * 3}px` }}
              />
            ))}
          </div>
          <span
            className={cn(
              "ml-2 flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium",
              isConnected
                ? "bg-emerald-500/20 text-emerald-400"
                : "bg-red-500/20 text-red-400"
            )}
          >
            <span className={cn("h-1.5 w-1.5 rounded-full", isConnected ? "bg-emerald-400 animate-pulse" : "bg-red-400")} />
            {isConnected ? "LIVE" : "OFFLINE"}
          </span>
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-3 divide-x divide-white/10">
        <div className="p-4 text-center">
          <div className="flex items-center justify-center gap-1 text-blue-400">
            <Clock className="h-4 w-4" />
          </div>
          <div className="mt-1 text-2xl font-bold text-white">{eta.toFixed(1)}</div>
          <div className="text-xs text-white/50">min ETA</div>
        </div>
        <div className="p-4 text-center">
          <div className="flex items-center justify-center gap-1 text-amber-400">
            <MapPin className="h-4 w-4" />
          </div>
          <div className="mt-1 text-2xl font-bold text-white">{distance.toFixed(1)}</div>
          <div className="text-xs text-white/50">km away</div>
        </div>
        <div className="p-4 text-center">
          <div className="flex items-center justify-center gap-1 text-emerald-400">
            <Activity className="h-4 w-4" />
          </div>
          <div className="mt-1 text-2xl font-bold text-white">{speed}</div>
          <div className="text-xs text-white/50">km/h</div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="px-4 py-3">
        <div className="flex items-center justify-between text-xs text-white/60 mb-2">
          <span>En Route Progress</span>
          <span>{Math.min(100, Math.round((1 - eta / 10) * 100))}%</span>
        </div>
        <div className="h-2 rounded-full bg-white/10 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400 transition-all duration-1000 relative overflow-hidden"
            style={{ width: `${Math.min(100, (1 - eta / 10) * 100)}%` }}
          >
            <div className="absolute inset-0 animate-shimmer" />
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="border-t border-white/10 px-4 py-3">
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-emerald-500" />
            <span className="text-white/70">Dispatched</span>
          </div>
          <ChevronRight className="h-3 w-3 text-white/30" />
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-blue-500 animate-pulse" />
            <span className="text-white">En Route</span>
          </div>
          <ChevronRight className="h-3 w-3 text-white/30" />
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-white/30" />
            <span className="text-white/40">Arrived</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-white/10 bg-white/5 px-4 py-2">
        <div className="flex items-center gap-2 text-xs text-white/50">
          <Radio className="h-3 w-3" />
          <span>Last update: {lastUpdate.toLocaleTimeString()}</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-white/50">
          <span>Tracking: {formatTime(elapsedTime)}</span>
        </div>
      </div>
    </GlassCard>
  )
}

// Animated connection pulse
export function ConnectionPulse({ isActive = true }: { isActive?: boolean }) {
  if (!isActive) return null

  return (
    <div className="relative flex items-center justify-center">
      <div className="absolute h-4 w-4 rounded-full bg-emerald-500/50 animate-ping" />
      <div className="relative h-2 w-2 rounded-full bg-emerald-500" />
    </div>
  )
}

// Real-time data stream indicator
export function DataStream({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-1", className)}>
      {[...Array(5)].map((_, i) => (
        <div
          key={i}
          className="h-4 w-1 rounded-full bg-primary/60 animate-pulse"
          style={{
            animationDelay: `${i * 0.1}s`,
            height: `${Math.random() * 12 + 8}px`,
          }}
        />
      ))}
    </div>
  )
}
