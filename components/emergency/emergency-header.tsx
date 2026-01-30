"use client"

import { cn } from "@/lib/utils"
import { Activity, Radio, Shield } from "lucide-react"
import Link from "next/link"

interface EmergencyHeaderProps {
  currentView: "victim" | "command" | "ambulance" | "hospital"
}

export function EmergencyHeader({ currentView }: EmergencyHeaderProps) {
  const navItems = [
    { id: "victim", label: "Emergency", href: "/" },
    { id: "command", label: "Command Center", href: "/command" },
    { id: "ambulance", label: "Ambulance", href: "/ambulance" },
    { id: "hospital", label: "Hospital", href: "/hospital" },
  ] as const

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 shadow-lg shadow-emerald-500/25">
            <Activity className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white">
              MedResponse<span className="text-emerald-400">AI</span>
            </h1>
            <p className="text-xs text-white/40">Emergency Medical System</p>
          </div>
        </Link>

        {/* Navigation */}
        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className={cn(
                "rounded-lg px-4 py-2 text-sm font-medium transition-colors",
                currentView === item.id
                  ? "bg-white/10 text-white"
                  : "text-white/60 hover:bg-white/5 hover:text-white"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Status indicators */}
        <div className="flex items-center gap-4">
          <div className="hidden items-center gap-2 sm:flex">
            <Radio className="h-4 w-4 animate-pulse text-emerald-400" />
            <span className="text-xs text-white/60">System Online</span>
          </div>
          <div className="flex items-center gap-2 rounded-lg bg-emerald-500/10 px-3 py-1.5">
            <Shield className="h-4 w-4 text-emerald-400" />
            <span className="text-xs font-medium text-emerald-400">PROTECTED</span>
          </div>
        </div>
      </div>
    </header>
  )
}
