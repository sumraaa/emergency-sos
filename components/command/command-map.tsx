"use client"

import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"
import { GlassCard } from "@/components/emergency/glass-card"

interface Marker {
  id: string
  type: "emergency" | "ambulance" | "hospital"
  lat: number
  lng: number
  label: string
  status?: string
}

interface CommandMapProps {
  markers: Marker[]
  centerLat?: number
  centerLng?: number
  className?: string
}

export function CommandMap({
  markers,
  centerLat = 40.7128,
  centerLng = -74.006,
  className,
}: CommandMapProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [dimensions, setDimensions] = useState({ width: 1000, height: 600 })
  const [animationFrame, setAnimationFrame] = useState(0)

  useEffect(() => {
    const updateDimensions = () => {
      if (canvasRef.current?.parentElement) {
        const parent = canvasRef.current.parentElement
        setDimensions({
          width: parent.clientWidth,
          height: Math.max(parent.clientHeight, 600),
        })
      }
    }

    updateDimensions()
    window.addEventListener("resize", updateDimensions)
    return () => window.removeEventListener("resize", updateDimensions)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimationFrame((prev) => (prev + 1) % 100)
    }, 50)
    return () => clearInterval(interval)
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

    // Background
    ctx.fillStyle = "#050a14"
    ctx.fillRect(0, 0, dimensions.width, dimensions.height)

    // Draw hexagonal grid
    const hexSize = 40
    ctx.strokeStyle = "rgba(59, 130, 246, 0.08)"
    ctx.lineWidth = 1

    for (let row = 0; row < dimensions.height / (hexSize * 1.5) + 1; row++) {
      for (let col = 0; col < dimensions.width / (hexSize * 1.73) + 1; col++) {
        const x = col * hexSize * 1.73 + (row % 2 === 1 ? hexSize * 0.865 : 0)
        const y = row * hexSize * 1.5

        ctx.beginPath()
        for (let i = 0; i < 6; i++) {
          const angle = (Math.PI / 3) * i - Math.PI / 6
          const hx = x + hexSize * 0.8 * Math.cos(angle)
          const hy = y + hexSize * 0.8 * Math.sin(angle)
          if (i === 0) ctx.moveTo(hx, hy)
          else ctx.lineTo(hx, hy)
        }
        ctx.closePath()
        ctx.stroke()
      }
    }

    // Draw radar sweep
    const centerX = dimensions.width / 2
    const centerY = dimensions.height / 2
    const maxRadius = Math.min(dimensions.width, dimensions.height) / 2 - 30
    const sweepAngle = ((animationFrame / 100) * Math.PI * 2) % (Math.PI * 2)

    // Radar rings
    for (let i = 1; i <= 5; i++) {
      const radius = (maxRadius / 5) * i
      ctx.beginPath()
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2)
      ctx.strokeStyle = `rgba(59, 130, 246, ${0.12 - i * 0.015})`
      ctx.lineWidth = 1
      ctx.stroke()

      // Distance labels
      ctx.fillStyle = "rgba(59, 130, 246, 0.3)"
      ctx.font = "10px Inter, sans-serif"
      ctx.fillText(`${i * 2}km`, centerX + radius - 20, centerY - 5)
    }

    // Sweep gradient
    const gradient = ctx.createConicGradient(sweepAngle, centerX, centerY)
    gradient.addColorStop(0, "rgba(34, 197, 94, 0)")
    gradient.addColorStop(0.05, "rgba(34, 197, 94, 0.15)")
    gradient.addColorStop(0.1, "rgba(34, 197, 94, 0)")

    ctx.beginPath()
    ctx.moveTo(centerX, centerY)
    ctx.arc(centerX, centerY, maxRadius, sweepAngle - 0.5, sweepAngle)
    ctx.closePath()
    ctx.fillStyle = gradient
    ctx.fill()

    // Crosshairs
    ctx.strokeStyle = "rgba(59, 130, 246, 0.2)"
    ctx.setLineDash([5, 5])
    ctx.beginPath()
    ctx.moveTo(centerX, 30)
    ctx.lineTo(centerX, dimensions.height - 30)
    ctx.moveTo(30, centerY)
    ctx.lineTo(dimensions.width - 30, centerY)
    ctx.stroke()
    ctx.setLineDash([])

    // Draw markers
    const scale = maxRadius / 0.08

    markers.forEach((marker) => {
      const x = centerX + (marker.lng - centerLng) * scale
      const y = centerY - (marker.lat - centerLat) * scale

      if (marker.type === "emergency") {
        // Pulsing emergency marker
        const pulse = (animationFrame / 25) % 4
        ctx.beginPath()
        ctx.arc(x, y, 15 + pulse * 5, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(239, 68, 68, ${0.3 - pulse * 0.075})`
        ctx.fill()

        ctx.beginPath()
        ctx.arc(x, y, 10, 0, Math.PI * 2)
        ctx.fillStyle = "rgba(239, 68, 68, 0.5)"
        ctx.fill()

        ctx.beginPath()
        ctx.arc(x, y, 6, 0, Math.PI * 2)
        ctx.fillStyle = "#ef4444"
        ctx.fill()
      } else if (marker.type === "ambulance") {
        // Ambulance marker
        const isMoving = marker.status === "en-route"
        ctx.beginPath()
        ctx.arc(x, y, isMoving ? 12 : 10, 0, Math.PI * 2)
        ctx.fillStyle = isMoving ? "rgba(34, 197, 94, 0.3)" : "rgba(34, 197, 94, 0.2)"
        ctx.fill()

        ctx.beginPath()
        ctx.arc(x, y, 6, 0, Math.PI * 2)
        ctx.fillStyle = isMoving ? "#22c55e" : "#4ade80"
        ctx.fill()

        ctx.fillStyle = "#fff"
        ctx.font = "bold 9px Inter, sans-serif"
        ctx.textAlign = "center"
        ctx.fillText(marker.label, x, y + 20)
      } else if (marker.type === "hospital") {
        // Hospital marker
        ctx.beginPath()
        ctx.arc(x, y, 12, 0, Math.PI * 2)
        ctx.fillStyle = "rgba(59, 130, 246, 0.2)"
        ctx.fill()

        ctx.beginPath()
        ctx.arc(x, y, 8, 0, Math.PI * 2)
        ctx.fillStyle = "#3b82f6"
        ctx.fill()

        // Cross
        ctx.strokeStyle = "#fff"
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.moveTo(x - 4, y)
        ctx.lineTo(x + 4, y)
        ctx.moveTo(x, y - 4)
        ctx.lineTo(x, y + 4)
        ctx.stroke()
      }
    })

    // Corner decorations (HUD style)
    ctx.strokeStyle = "rgba(59, 130, 246, 0.5)"
    ctx.lineWidth = 2

    // Top-left
    ctx.beginPath()
    ctx.moveTo(20, 50)
    ctx.lineTo(20, 20)
    ctx.lineTo(50, 20)
    ctx.stroke()

    // Top-right
    ctx.beginPath()
    ctx.moveTo(dimensions.width - 50, 20)
    ctx.lineTo(dimensions.width - 20, 20)
    ctx.lineTo(dimensions.width - 20, 50)
    ctx.stroke()

    // Bottom-left
    ctx.beginPath()
    ctx.moveTo(20, dimensions.height - 50)
    ctx.lineTo(20, dimensions.height - 20)
    ctx.lineTo(50, dimensions.height - 20)
    ctx.stroke()

    // Bottom-right
    ctx.beginPath()
    ctx.moveTo(dimensions.width - 50, dimensions.height - 20)
    ctx.lineTo(dimensions.width - 20, dimensions.height - 20)
    ctx.lineTo(dimensions.width - 20, dimensions.height - 50)
    ctx.stroke()
  }, [markers, centerLat, centerLng, dimensions, animationFrame])

  return (
    <GlassCard variant="elevated" className={cn("overflow-hidden p-0", className)}>
      <div className="relative h-full w-full" style={{ minHeight: 600 }}>
        <canvas
          ref={canvasRef}
          style={{ width: dimensions.width, height: dimensions.height }}
          className="h-full w-full"
        />

        {/* HUD Overlay */}
        <div className="absolute left-4 top-4 space-y-2">
          <div className="rounded-lg border border-white/10 bg-black/60 px-4 py-2 backdrop-blur-sm">
            <div className="text-xs text-white/50">COMMAND CENTER</div>
            <div className="font-mono text-lg text-emerald-400">SECTOR A-7</div>
          </div>
        </div>

        <div className="absolute right-4 top-4 space-y-2 text-right">
          <div className="rounded-lg border border-white/10 bg-black/60 px-4 py-2 backdrop-blur-sm">
            <div className="text-xs text-white/50">ACTIVE INCIDENTS</div>
            <div className="font-mono text-2xl text-red-400">
              {markers.filter((m) => m.type === "emergency").length}
            </div>
          </div>
        </div>

        <div className="absolute bottom-4 left-4 flex gap-4">
          <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-black/60 px-3 py-1.5 backdrop-blur-sm">
            <div className="h-3 w-3 animate-pulse rounded-full bg-red-500" />
            <span className="text-xs text-white/70">Emergency</span>
          </div>
          <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-black/60 px-3 py-1.5 backdrop-blur-sm">
            <div className="h-3 w-3 rounded-full bg-emerald-500" />
            <span className="text-xs text-white/70">Ambulance</span>
          </div>
          <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-black/60 px-3 py-1.5 backdrop-blur-sm">
            <div className="h-3 w-3 rounded-full bg-blue-500" />
            <span className="text-xs text-white/70">Hospital</span>
          </div>
        </div>

        <div className="absolute bottom-4 right-4 rounded-lg border border-white/10 bg-black/60 px-4 py-2 backdrop-blur-sm">
          <div className="text-xs text-white/50">COORDINATES</div>
          <div className="font-mono text-sm text-white">
            {centerLat.toFixed(4)}N, {Math.abs(centerLng).toFixed(4)}W
          </div>
        </div>
      </div>
    </GlassCard>
  )
}
