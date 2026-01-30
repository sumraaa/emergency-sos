"use client"

import { useEffect, useRef } from "react"
import { cn } from "@/lib/utils"

interface HeartbeatMonitorProps {
  bpm?: number
  isActive?: boolean
  color?: "red" | "green" | "blue"
  className?: string
}

export function HeartbeatMonitor({
  bpm = 72,
  isActive = true,
  color = "red",
  className,
}: HeartbeatMonitorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number>(0)

  const colorMap = {
    red: { main: "#ef4444", glow: "rgba(239, 68, 68, 0.5)" },
    green: { main: "#22c55e", glow: "rgba(34, 197, 94, 0.5)" },
    blue: { main: "#3b82f6", glow: "rgba(59, 130, 246, 0.5)" },
  }

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const width = canvas.width
    const height = canvas.height
    const centerY = height / 2
    let offset = 0

    const colors = colorMap[color]

    const drawHeartbeat = () => {
      ctx.fillStyle = "rgba(10, 15, 26, 0.3)"
      ctx.fillRect(0, 0, width, height)

      // Draw grid lines
      ctx.strokeStyle = "rgba(255, 255, 255, 0.05)"
      ctx.lineWidth = 1
      for (let y = 0; y < height; y += 20) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(width, y)
        ctx.stroke()
      }

      if (!isActive) {
        // Flatline
        ctx.beginPath()
        ctx.moveTo(0, centerY)
        ctx.lineTo(width, centerY)
        ctx.strokeStyle = colors.main
        ctx.lineWidth = 2
        ctx.stroke()
        return
      }

      // Draw heartbeat line
      ctx.beginPath()
      ctx.strokeStyle = colors.main
      ctx.lineWidth = 2
      ctx.shadowColor = colors.glow
      ctx.shadowBlur = 10

      const beatWidth = 80 // Width of one heartbeat cycle
      const speed = (60 / bpm) * 60 // Pixels per frame based on BPM

      for (let x = 0; x < width; x++) {
        const adjustedX = (x + offset) % beatWidth
        let y = centerY

        // Create heartbeat waveform
        if (adjustedX < 10) {
          y = centerY
        } else if (adjustedX < 15) {
          y = centerY - (adjustedX - 10) * 3
        } else if (adjustedX < 20) {
          y = centerY - 15 + (adjustedX - 15) * 3
        } else if (adjustedX < 25) {
          y = centerY - (adjustedX - 20) * 8
        } else if (adjustedX < 30) {
          y = centerY - 40 + (adjustedX - 25) * 16
        } else if (adjustedX < 35) {
          y = centerY + 40 - (adjustedX - 30) * 10
        } else if (adjustedX < 40) {
          y = centerY - 10 + (adjustedX - 35) * 2
        } else {
          y = centerY
        }

        if (x === 0) {
          ctx.moveTo(x, y)
        } else {
          ctx.lineTo(x, y)
        }
      }

      ctx.stroke()
      ctx.shadowBlur = 0

      // Draw scanning line
      const scanX = (offset * 3) % width
      ctx.beginPath()
      ctx.moveTo(scanX, 0)
      ctx.lineTo(scanX, height)
      ctx.strokeStyle = `${colors.main}40`
      ctx.lineWidth = 2
      ctx.stroke()

      offset += speed / 60

      animationRef.current = requestAnimationFrame(drawHeartbeat)
    }

    drawHeartbeat()

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [bpm, isActive, color])

  return (
    <div className={cn("relative overflow-hidden rounded-lg", className)}>
      <canvas
        ref={canvasRef}
        width={300}
        height={80}
        className="w-full h-full"
        style={{ background: "rgba(10, 15, 26, 0.8)" }}
      />
      {isActive && (
        <div className="absolute right-2 top-2 flex items-center gap-2">
          <span
            className="h-2 w-2 rounded-full animate-pulse"
            style={{ backgroundColor: colorMap[color].main }}
          />
          <span className="text-xs font-mono text-white/70">{bpm} BPM</span>
        </div>
      )}
    </div>
  )
}

// Mini heartbeat indicator
export function HeartbeatPulse({
  isActive = true,
  color = "red",
  size = "md",
}: {
  isActive?: boolean
  color?: "red" | "green" | "blue"
  size?: "sm" | "md" | "lg"
}) {
  const sizeMap = {
    sm: "h-4 w-4",
    md: "h-6 w-6",
    lg: "h-8 w-8",
  }

  const colorMap = {
    red: "text-red-500",
    green: "text-emerald-500",
    blue: "text-blue-500",
  }

  return (
    <div className={cn("relative", sizeMap[size])}>
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className={cn(
          colorMap[color],
          isActive && "animate-heartbeat"
        )}
      >
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
      </svg>
      {isActive && (
        <div
          className={cn(
            "absolute inset-0 rounded-full animate-ping opacity-50",
            color === "red" && "bg-red-500",
            color === "green" && "bg-emerald-500",
            color === "blue" && "bg-blue-500"
          )}
        />
      )}
    </div>
  )
}
