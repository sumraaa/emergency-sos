"use client"

import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

interface NavigationHUDProps {
  speed: number
  heading: number
  eta: number
  distance: number
  nextTurn?: {
    direction: "left" | "right" | "straight"
    distance: number
    street: string
  }
  className?: string
}

export function NavigationHUD({
  speed,
  heading,
  eta,
  distance,
  nextTurn,
  className,
}: NavigationHUDProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [dimensions, setDimensions] = useState({ width: 600, height: 300 })

  useEffect(() => {
    const updateDimensions = () => {
      if (canvasRef.current?.parentElement) {
        const parent = canvasRef.current.parentElement
        setDimensions({
          width: parent.clientWidth,
          height: 300,
        })
      }
    }

    updateDimensions()
    window.addEventListener("resize", updateDimensions)
    return () => window.removeEventListener("resize", updateDimensions)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const dpr = window.devicePixelRatio || 1
    canvas.width = dimensions.width * dpr
    canvas.height = dimensions.height * dpr
    ctx.scale(dpr, dpr)

    // Clear
    ctx.fillStyle = "#050a14"
    ctx.fillRect(0, 0, dimensions.width, dimensions.height)

    const centerX = dimensions.width / 2
    const centerY = dimensions.height - 40

    // Draw road perspective
    ctx.strokeStyle = "rgba(34, 197, 94, 0.3)"
    ctx.lineWidth = 2

    // Road edges
    ctx.beginPath()
    ctx.moveTo(centerX - 200, dimensions.height)
    ctx.lineTo(centerX - 20, 80)
    ctx.stroke()

    ctx.beginPath()
    ctx.moveTo(centerX + 200, dimensions.height)
    ctx.lineTo(centerX + 20, 80)
    ctx.stroke()

    // Center line (dashed)
    ctx.setLineDash([20, 20])
    ctx.beginPath()
    ctx.moveTo(centerX, dimensions.height)
    ctx.lineTo(centerX, 80)
    ctx.stroke()
    ctx.setLineDash([])

    // Lane markings
    ctx.strokeStyle = "rgba(34, 197, 94, 0.2)"
    ctx.beginPath()
    ctx.moveTo(centerX - 100, dimensions.height)
    ctx.lineTo(centerX - 10, 80)
    ctx.stroke()

    ctx.beginPath()
    ctx.moveTo(centerX + 100, dimensions.height)
    ctx.lineTo(centerX + 10, 80)
    ctx.stroke()

    // Horizon glow
    const gradient = ctx.createLinearGradient(0, 0, 0, 100)
    gradient.addColorStop(0, "rgba(34, 197, 94, 0.2)")
    gradient.addColorStop(1, "rgba(34, 197, 94, 0)")
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, dimensions.width, 100)

    // Compass at top
    const compassY = 50
    const compassRadius = 35

    ctx.strokeStyle = "rgba(59, 130, 246, 0.5)"
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.arc(centerX, compassY, compassRadius, 0, Math.PI * 2)
    ctx.stroke()

    // Compass direction marker
    const headingRad = (heading - 90) * (Math.PI / 180)
    ctx.beginPath()
    ctx.moveTo(centerX, compassY)
    ctx.lineTo(
      centerX + Math.cos(headingRad) * (compassRadius - 5),
      compassY + Math.sin(headingRad) * (compassRadius - 5)
    )
    ctx.strokeStyle = "#ef4444"
    ctx.lineWidth = 3
    ctx.stroke()

    // Compass labels
    ctx.fillStyle = "rgba(255, 255, 255, 0.6)"
    ctx.font = "bold 10px Inter, sans-serif"
    ctx.textAlign = "center"
    ctx.fillText("N", centerX, compassY - compassRadius - 8)
    ctx.fillText("S", centerX, compassY + compassRadius + 14)
    ctx.fillText("E", centerX + compassRadius + 10, compassY + 4)
    ctx.fillText("W", centerX - compassRadius - 10, compassY + 4)

    // Draw turn indicator if needed
    if (nextTurn) {
      const turnX = nextTurn.direction === "left" ? 60 : dimensions.width - 60
      const arrowSize = 30

      ctx.fillStyle =
        nextTurn.direction === "straight"
          ? "rgba(59, 130, 246, 0.3)"
          : "rgba(34, 197, 94, 0.3)"
      ctx.beginPath()
      ctx.arc(turnX, 60, 40, 0, Math.PI * 2)
      ctx.fill()

      ctx.strokeStyle =
        nextTurn.direction === "straight" ? "#3b82f6" : "#22c55e"
      ctx.lineWidth = 3

      if (nextTurn.direction === "left") {
        ctx.beginPath()
        ctx.moveTo(turnX + 15, 60)
        ctx.lineTo(turnX - 15, 60)
        ctx.lineTo(turnX - 15, 45)
        ctx.stroke()
        // Arrow head
        ctx.beginPath()
        ctx.moveTo(turnX - 15, 40)
        ctx.lineTo(turnX - 25, 50)
        ctx.lineTo(turnX - 5, 50)
        ctx.closePath()
        ctx.fillStyle = "#22c55e"
        ctx.fill()
      } else if (nextTurn.direction === "right") {
        ctx.beginPath()
        ctx.moveTo(turnX - 15, 60)
        ctx.lineTo(turnX + 15, 60)
        ctx.lineTo(turnX + 15, 45)
        ctx.stroke()
        // Arrow head
        ctx.beginPath()
        ctx.moveTo(turnX + 15, 40)
        ctx.lineTo(turnX + 5, 50)
        ctx.lineTo(turnX + 25, 50)
        ctx.closePath()
        ctx.fillStyle = "#22c55e"
        ctx.fill()
      } else {
        ctx.beginPath()
        ctx.moveTo(turnX, 75)
        ctx.lineTo(turnX, 45)
        ctx.stroke()
        // Arrow head
        ctx.beginPath()
        ctx.moveTo(turnX, 35)
        ctx.lineTo(turnX - 10, 50)
        ctx.lineTo(turnX + 10, 50)
        ctx.closePath()
        ctx.fillStyle = "#3b82f6"
        ctx.fill()
      }
    }
  }, [heading, nextTurn, dimensions])

  return (
    <div className={cn("relative overflow-hidden rounded-2xl border border-white/10", className)}>
      <canvas
        ref={canvasRef}
        style={{ width: dimensions.width, height: dimensions.height }}
        className="w-full"
      />

      {/* Speed indicator */}
      <div className="absolute bottom-4 left-4 rounded-xl bg-black/60 px-4 py-3 backdrop-blur-sm">
        <div className="text-xs text-white/50">SPEED</div>
        <div className="flex items-baseline gap-1">
          <span className="font-mono text-4xl font-bold text-white">{speed}</span>
          <span className="text-sm text-white/50">km/h</span>
        </div>
      </div>

      {/* Distance to destination */}
      <div className="absolute bottom-4 right-4 rounded-xl bg-black/60 px-4 py-3 backdrop-blur-sm">
        <div className="text-xs text-white/50">DISTANCE</div>
        <div className="flex items-baseline gap-1">
          <span className="font-mono text-4xl font-bold text-emerald-400">
            {distance.toFixed(1)}
          </span>
          <span className="text-sm text-white/50">km</span>
        </div>
      </div>

      {/* ETA */}
      <div className="absolute right-4 top-4 rounded-xl bg-black/60 px-4 py-3 backdrop-blur-sm">
        <div className="text-xs text-white/50">ETA</div>
        <div className="flex items-baseline gap-1">
          <span className="font-mono text-3xl font-bold text-blue-400">{eta}</span>
          <span className="text-sm text-white/50">min</span>
        </div>
      </div>

      {/* Next turn instruction */}
      {nextTurn && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-xl bg-emerald-500/20 px-6 py-2 backdrop-blur-sm">
          <div className="text-center">
            <span className="text-sm font-medium text-emerald-400">
              In {nextTurn.distance}m, turn {nextTurn.direction}
            </span>
            <span className="mx-2 text-white/40">|</span>
            <span className="text-sm text-white/70">{nextTurn.street}</span>
          </div>
        </div>
      )}
    </div>
  )
}
