"use client"

import { useState, useEffect, useCallback } from "react"
import { cn } from "@/lib/utils"

interface SOSButtonProps {
  onActivate: () => void
  isActive: boolean
  isLoading?: boolean
}

export function SOSButton({ onActivate, isActive, isLoading }: SOSButtonProps) {
  const [pulseScale, setPulseScale] = useState(1)

  useEffect(() => {
    if (!isActive && !isLoading) {
      const interval = setInterval(() => {
        setPulseScale((prev) => (prev === 1 ? 1.05 : 1))
      }, 1500)
      return () => clearInterval(interval)
    }
  }, [isActive, isLoading])

  const handleClick = useCallback(() => {
    if (!isLoading) {
      onActivate()
    }
  }, [onActivate, isLoading])

  return (
    <div className="relative flex items-center justify-center">
      {/* Outer glow rings */}
      <div
        className={cn(
          "absolute rounded-full transition-all duration-1000",
          isActive
            ? "h-80 w-80 animate-ping bg-red-500/20"
            : "h-72 w-72 bg-red-500/10"
        )}
      />
      <div
        className={cn(
          "absolute rounded-full transition-all duration-700",
          isActive
            ? "h-72 w-72 animate-pulse bg-red-500/30"
            : "h-64 w-64 bg-red-500/15"
        )}
      />
      <div
        className={cn(
          "absolute h-56 w-56 rounded-full transition-all duration-500",
          isActive ? "bg-red-500/40" : "bg-red-500/20"
        )}
      />

      {/* Main button */}
      <button
        onClick={handleClick}
        disabled={isLoading}
        style={{ transform: `scale(${pulseScale})` }}
        className={cn(
          "relative z-10 flex h-48 w-48 flex-col items-center justify-center rounded-full transition-all duration-300",
          "bg-gradient-to-br from-red-500 via-red-600 to-red-700",
          "shadow-[0_0_60px_rgba(239,68,68,0.5),inset_0_2px_20px_rgba(255,255,255,0.2)]",
          "hover:shadow-[0_0_80px_rgba(239,68,68,0.7),inset_0_2px_20px_rgba(255,255,255,0.3)]",
          "active:scale-95",
          isActive && "bg-gradient-to-br from-red-600 via-red-700 to-red-800",
          isLoading && "cursor-wait opacity-80"
        )}
        aria-label="Emergency SOS Button"
      >
        {/* Inner glow */}
        <div className="absolute inset-4 rounded-full bg-gradient-to-br from-red-400/30 to-transparent" />

        {/* Button content */}
        <div className="relative z-10 flex flex-col items-center">
          {isLoading ? (
            <>
              <div className="mb-2 h-8 w-8 animate-spin rounded-full border-4 border-white/30 border-t-white" />
              <span className="text-sm font-medium tracking-wider text-white/90">
                LOCATING...
              </span>
            </>
          ) : isActive ? (
            <>
              <span className="text-4xl font-black tracking-wider text-white drop-shadow-lg">
                ACTIVE
              </span>
              <span className="mt-1 text-sm font-medium tracking-wider text-white/80">
                HELP IS COMING
              </span>
            </>
          ) : (
            <>
              <span className="text-5xl font-black tracking-wider text-white drop-shadow-lg">
                SOS
              </span>
              <span className="mt-2 text-xs font-medium tracking-wider text-white/80">
                TAP FOR EMERGENCY
              </span>
            </>
          )}
        </div>

        {/* Highlight effect */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-b from-white/10 to-transparent" />
      </button>
    </div>
  )
}
