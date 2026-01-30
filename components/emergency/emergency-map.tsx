"use client"

import { useEffect, useRef, useState, useCallback } from "react"
import { cn } from "@/lib/utils"
import type { Hospital, Ambulance } from "@/lib/emergency-types"
import { GlassCard } from "./glass-card"
import { Locate, ZoomIn, ZoomOut, AlertTriangle, Loader2 } from "lucide-react"

interface EmergencyMapProps {
  userLocation: { latitude: number; longitude: number } | null
  hospitals: Hospital[]
  ambulances: Ambulance[]
  selectedHospital?: Hospital | null
  assignedAmbulance?: Ambulance | null
  className?: string
}

type MapStatus = "loading" | "ready" | "error"

export function EmergencyMap({
  userLocation,
  hospitals,
  ambulances,
  selectedHospital,
  assignedAmbulance,
  className,
}: EmergencyMapProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null)
  // Using any types for Google Maps objects since we load them dynamically
  // biome-ignore lint/suspicious/noExplicitAny: Google Maps loaded dynamically
  const mapRef = useRef<any>(null)
  const markersRef = useRef<{
    // biome-ignore lint/suspicious/noExplicitAny: Google Maps loaded dynamically
    user: any
    // biome-ignore lint/suspicious/noExplicitAny: Google Maps loaded dynamically
    hospitals: any[]
    // biome-ignore lint/suspicious/noExplicitAny: Google Maps loaded dynamically
    ambulances: any[]
    // biome-ignore lint/suspicious/noExplicitAny: Google Maps loaded dynamically
    routes: any[]
  }>({
    user: null,
    hospitals: [],
    ambulances: [],
    routes: [],
  })

  const [mapStatus, setMapStatus] = useState<MapStatus>("loading")
  const [errorMessage, setErrorMessage] = useState<string>("")
  const [mapStyle, setMapStyle] = useState<"satellite" | "roadmap" | "hybrid" | "terrain">("satellite")
  const [isApiLoaded, setIsApiLoaded] = useState(false)

  // Load Google Maps API
  useEffect(() => {
    if (typeof window === "undefined") return

    // Check if already loaded
    // biome-ignore lint/suspicious/noExplicitAny: Google Maps on window
    if ((window as any).google?.maps) {
      setIsApiLoaded(true)
      setMapStatus("ready")
      return
    }

    // Define the callback function
    // biome-ignore lint/suspicious/noExplicitAny: Google Maps callback
    ;(window as any).initGoogleMap = () => {
      setIsApiLoaded(true)
      setMapStatus("ready")
    }

    // Check if script already exists
    const existingScript = document.querySelector('script[src*="maps.googleapis.com"]')
    if (existingScript) {
      existingScript.addEventListener("load", () => {
        setIsApiLoaded(true)
        setMapStatus("ready")
      })
      existingScript.addEventListener("error", () => {
        setMapStatus("error")
        setErrorMessage("Failed to load Google Maps API. Please check your API key.")
      })
      return
    }

    // Load the Google Maps script
    const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY

    if (!apiKey) {
      setMapStatus("error")
      setErrorMessage("Google Maps API key not configured. Please add NEXT_PUBLIC_GOOGLE_MAPS_API_KEY to your environment variables.")
      return
    }

    const script = document.createElement("script")
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&callback=initGoogleMap&libraries=marker&v=weekly`
    script.async = true
    script.defer = true

    script.onerror = () => {
      setMapStatus("error")
      setErrorMessage("Failed to load Google Maps API. Please verify your API key is valid and has the Maps JavaScript API enabled.")
    }

    document.head.appendChild(script)

    return () => {
      // biome-ignore lint/suspicious/noExplicitAny: cleanup
      delete (window as any).initGoogleMap
    }
  }, [])

  // Initialize the map
  useEffect(() => {
    if (!isApiLoaded || !mapContainerRef.current || mapRef.current) return
    // biome-ignore lint/suspicious/noExplicitAny: Google Maps on window
    const google = (window as any).google

    try {
      const defaultCenter = userLocation
        ? { lat: userLocation.latitude, lng: userLocation.longitude }
        : { lat: 40.7128, lng: -74.006 }

      const map = new google.maps.Map(mapContainerRef.current, {
        center: defaultCenter,
        zoom: 17,
        mapTypeId: google.maps.MapTypeId.SATELLITE,
        mapTypeControl: false,
        streetViewControl: false,
        fullscreenControl: false,
        zoomControl: false,
        gestureHandling: "greedy",
        styles: [
          {
            elementType: "labels.text.fill",
            stylers: [{ color: "#ffffff" }],
          },
          {
            elementType: "labels.text.stroke",
            stylers: [{ color: "#000000" }, { weight: 2 }],
          },
        ],
        mapId: "emergency_map",
      })

      mapRef.current = map
      setMapStatus("ready")
    } catch (err) {
      console.error("[v0] Error initializing Google Map:", err)
      setMapStatus("error")
      setErrorMessage("Failed to initialize the map. Please refresh the page.")
    }
  }, [isApiLoaded, userLocation])

  // Update map type when style changes
  useEffect(() => {
    if (!mapRef.current || !isApiLoaded) return
    // biome-ignore lint/suspicious/noExplicitAny: Google Maps on window
    const google = (window as any).google

    const mapTypeMap: Record<string, string> = {
      satellite: google.maps.MapTypeId.SATELLITE,
      roadmap: google.maps.MapTypeId.ROADMAP,
      hybrid: google.maps.MapTypeId.HYBRID,
      terrain: google.maps.MapTypeId.TERRAIN,
    }

    mapRef.current.setMapTypeId(mapTypeMap[mapStyle])
  }, [mapStyle, isApiLoaded])

  // Clear all markers helper
  const clearMarkers = useCallback(() => {
    markersRef.current.hospitals.forEach((m) => { if (m) m.map = null })
    markersRef.current.ambulances.forEach((m) => { if (m) m.map = null })
    markersRef.current.routes.forEach((r) => { if (r) r.setMap(null) })
    if (markersRef.current.user) markersRef.current.user.map = null

    markersRef.current = {
      user: null,
      hospitals: [],
      ambulances: [],
      routes: [],
    }
  }, [])

  // Update markers when data changes
  useEffect(() => {
    if (!mapRef.current || !isApiLoaded || mapStatus !== "ready") return
    // biome-ignore lint/suspicious/noExplicitAny: Google Maps on window
    const google = (window as any).google
    const map = mapRef.current

    // Clear existing markers
    clearMarkers()

    // Create user location marker with pulsing animation
    if (userLocation) {
      const userMarkerElement = document.createElement("div")
      userMarkerElement.innerHTML = `
        <div style="position: relative;">
          <div style="position: absolute; inset: 0; width: 48px; height: 48px; margin: -8px; background: rgba(239, 68, 68, 0.4); border-radius: 50%; animation: ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite;"></div>
          <div style="position: absolute; inset: 0; width: 64px; height: 64px; margin: -16px; background: rgba(239, 68, 68, 0.25); border-radius: 50%; animation: pulse 2s ease-in-out infinite;"></div>
          <div style="position: relative; display: flex; height: 32px; width: 32px; align-items: center; justify-content: center; border-radius: 50%; background: #ef4444; box-shadow: 0 0 20px rgba(239, 68, 68, 0.8); border: 3px solid white;">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
          </div>
        </div>
        <style>
          @keyframes ping { 0% { transform: scale(1); opacity: 1; } 75%, 100% { transform: scale(1.5); opacity: 0; } }
          @keyframes pulse { 0%, 100% { opacity: 0.5; } 50% { opacity: 0.8; } }
        </style>
      `

      const userMarker = new google.maps.marker.AdvancedMarkerElement({
        map,
        position: { lat: userLocation.latitude, lng: userLocation.longitude },
        content: userMarkerElement,
        zIndex: 1000,
        title: "Your Location",
      })

      const userInfoWindow = new google.maps.InfoWindow({
        content: `
          <div style="font-family: system-ui, sans-serif; padding: 12px; min-width: 200px;">
            <div style="font-weight: 700; color: #dc2626; font-size: 14px;">Your Location</div>
            <div style="font-size: 12px; color: #6b7280; margin-top: 6px;">
              ${userLocation.latitude.toFixed(6)}, ${userLocation.longitude.toFixed(6)}
            </div>
            <div style="font-size: 11px; color: #9ca3af; margin-top: 4px;">Emergency services are on the way</div>
          </div>
        `,
      })

      userMarker.addListener("click", () => {
        userInfoWindow.open(map, userMarker)
      })

      markersRef.current.user = userMarker
      map.setCenter({ lat: userLocation.latitude, lng: userLocation.longitude })
    }

    // Create hospital markers
    hospitals.forEach((hospital) => {
      const isSelected = selectedHospital?.id === hospital.id

      const hospitalMarkerElement = document.createElement("div")
      hospitalMarkerElement.innerHTML = `
        <div style="position: relative; display: flex; height: 40px; width: 40px; align-items: center; justify-content: center; border-radius: 12px; background: ${isSelected ? "#3b82f6" : "rgba(59, 130, 246, 0.9)"}; border: 2px solid ${isSelected ? "white" : "rgba(147, 197, 253, 0.5)"}; box-shadow: ${isSelected ? "0 0 20px rgba(59, 130, 246, 0.8)" : "0 4px 12px rgba(0,0,0,0.3)"};">
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 6v12"/>
            <path d="M6 12h12"/>
          </svg>
          ${isSelected ? '<div style="position: absolute; bottom: -4px; right: -4px; width: 12px; height: 12px; background: #22c55e; border-radius: 50%; border: 2px solid white;"></div>' : ""}
        </div>
      `

      const hospitalMarker = new google.maps.marker.AdvancedMarkerElement({
        map,
        position: { lat: hospital.latitude, lng: hospital.longitude },
        content: hospitalMarkerElement,
        zIndex: isSelected ? 500 : 100,
        title: hospital.name,
      })

      const hospitalInfoWindow = new google.maps.InfoWindow({
        content: `
          <div style="font-family: system-ui, sans-serif; padding: 12px; min-width: 220px;">
            <div style="font-weight: 700; color: #2563eb; font-size: 14px;">${hospital.name}</div>
            <div style="font-size: 12px; color: #6b7280; margin-top: 4px;">${hospital.address}</div>
            <div style="display: flex; gap: 16px; margin-top: 8px; font-size: 12px;">
              <div>
                <span style="color: #9ca3af;">ETA:</span>
                <span style="font-weight: 600; margin-left: 4px;">${hospital.eta} min</span>
              </div>
              <div>
                <span style="color: #9ca3af;">Beds:</span>
                <span style="font-weight: 600; margin-left: 4px; color: ${hospital.availableBeds > 5 ? "#16a34a" : "#d97706"};">${hospital.availableBeds}</span>
              </div>
            </div>
            ${hospital.traumaLevel ? `<div style="margin-top: 8px; display: inline-block; padding: 2px 8px; background: #fef2f2; color: #dc2626; border-radius: 4px; font-size: 11px; font-weight: 500;">Level ${hospital.traumaLevel} Trauma</div>` : ""}
          </div>
        `,
      })

      hospitalMarker.addListener("click", () => {
        hospitalInfoWindow.open(map, hospitalMarker)
      })

      markersRef.current.hospitals.push(hospitalMarker)
    })

    // Create ambulance markers
    ambulances.forEach((ambulance) => {
      const isAssigned = assignedAmbulance?.id === ambulance.id

      const ambulanceMarkerElement = document.createElement("div")
      ambulanceMarkerElement.innerHTML = `
        <div style="position: relative;">
          ${isAssigned ? '<div style="position: absolute; inset: 0; width: 56px; height: 56px; margin: -8px; background: rgba(34, 197, 94, 0.4); border-radius: 50%; animation: ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite;"></div>' : ""}
          <div style="position: relative; display: flex; height: 40px; width: 40px; align-items: center; justify-content: center; border-radius: 12px; background: ${isAssigned ? "#22c55e" : "rgba(34, 197, 94, 0.9)"}; border: 2px solid ${isAssigned ? "white" : "rgba(134, 239, 172, 0.5)"}; box-shadow: ${isAssigned ? "0 0 20px rgba(34, 197, 94, 0.8)" : "0 4px 12px rgba(0,0,0,0.3)"};">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10 10H6"/>
              <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/>
              <path d="M19 18h2a1 1 0 0 0 1-1v-3.28a1 1 0 0 0-.684-.948l-1.923-.641a1 1 0 0 1-.578-.502l-1.539-3.076A1 1 0 0 0 16.382 8H14"/>
              <circle cx="17" cy="18" r="2"/>
              <circle cx="7" cy="18" r="2"/>
            </svg>
          </div>
          <div style="position: absolute; bottom: -20px; left: 50%; transform: translateX(-50%); white-space: nowrap; background: rgba(0,0,0,0.8); padding: 2px 6px; border-radius: 4px; font-size: 10px; font-weight: 600; color: white;">
            ${ambulance.callSign}
          </div>
        </div>
        <style>
          @keyframes ping { 0% { transform: scale(1); opacity: 1; } 75%, 100% { transform: scale(1.5); opacity: 0; } }
        </style>
      `

      const ambulanceMarker = new google.maps.marker.AdvancedMarkerElement({
        map,
        position: { lat: ambulance.latitude, lng: ambulance.longitude },
        content: ambulanceMarkerElement,
        zIndex: isAssigned ? 800 : 200,
        title: ambulance.callSign,
      })

      const ambulanceInfoWindow = new google.maps.InfoWindow({
        content: `
          <div style="font-family: system-ui, sans-serif; padding: 12px; min-width: 220px;">
            <div style="display: flex; justify-content: space-between; align-items: center;">
              <div style="font-weight: 700; color: #16a34a; font-size: 14px;">${ambulance.callSign}</div>
              <div style="padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500; background: ${ambulance.status === "available" ? "#dcfce7" : ambulance.status === "en-route" ? "#dbeafe" : "#fef3c7"}; color: ${ambulance.status === "available" ? "#16a34a" : ambulance.status === "en-route" ? "#2563eb" : "#d97706"};">
                ${ambulance.status.charAt(0).toUpperCase() + ambulance.status.slice(1).replace("-", " ")}
              </div>
            </div>
            <div style="font-size: 12px; color: #6b7280; margin-top: 6px;">Crew: ${ambulance.crew} members</div>
            <div style="display: flex; gap: 16px; margin-top: 8px; font-size: 12px;">
              <div>
                <span style="color: #9ca3af;">ETA:</span>
                <span style="font-weight: 600; margin-left: 4px;">${ambulance.eta} min</span>
              </div>
              <div>
                <span style="color: #9ca3af;">Type:</span>
                <span style="font-weight: 600; margin-left: 4px;">${ambulance.vehicleType}</span>
              </div>
            </div>
          </div>
        `,
      })

      ambulanceMarker.addListener("click", () => {
        ambulanceInfoWindow.open(map, ambulanceMarker)
      })

      markersRef.current.ambulances.push(ambulanceMarker)
    })

    // Draw route from assigned ambulance to user
    if (userLocation && assignedAmbulance) {
      const routeToUser = new google.maps.Polyline({
        path: [
          { lat: assignedAmbulance.latitude, lng: assignedAmbulance.longitude },
          { lat: userLocation.latitude, lng: userLocation.longitude },
        ],
        geodesic: true,
        strokeColor: "#22c55e",
        strokeOpacity: 0.9,
        strokeWeight: 4,
        icons: [
          {
            icon: {
              path: "M 0,-1 0,1",
              strokeOpacity: 1,
              strokeWeight: 4,
              scale: 3,
            },
            offset: "0",
            repeat: "20px",
          },
        ],
        map,
      })

      markersRef.current.routes.push(routeToUser)

      // Animate the route dashes
      let offset = 0
      let animationFrame: number
      const animateRoute = () => {
        offset = (offset + 0.5) % 200
        const icons = routeToUser.get("icons")
        if (icons && icons[0]) {
          icons[0].offset = offset + "px"
          routeToUser.set("icons", icons)
        }
        animationFrame = requestAnimationFrame(animateRoute)
      }
      animateRoute()

      // Cleanup animation on unmount
      return () => {
        if (animationFrame) cancelAnimationFrame(animationFrame)
      }
    }

    // Draw route from user to selected hospital
    if (userLocation && selectedHospital) {
      const routeToHospital = new google.maps.Polyline({
        path: [
          { lat: userLocation.latitude, lng: userLocation.longitude },
          { lat: selectedHospital.latitude, lng: selectedHospital.longitude },
        ],
        geodesic: true,
        strokeColor: "#3b82f6",
        strokeOpacity: 0.7,
        strokeWeight: 3,
        icons: [
          {
            icon: {
              path: "M 0,-1 0,1",
              strokeOpacity: 0.8,
              strokeWeight: 3,
              scale: 2,
            },
            offset: "0",
            repeat: "15px",
          },
        ],
        map,
      })

      markersRef.current.routes.push(routeToHospital)
    }
  }, [userLocation, hospitals, ambulances, selectedHospital, assignedAmbulance, isApiLoaded, mapStatus, clearMarkers])

  // Map control handlers
  const handleZoomIn = () => mapRef.current?.setZoom((mapRef.current.getZoom() || 15) + 1)
  const handleZoomOut = () => mapRef.current?.setZoom((mapRef.current.getZoom() || 15) - 1)
  const handleRecenter = () => {
    if (userLocation && mapRef.current) {
      mapRef.current.panTo({ lat: userLocation.latitude, lng: userLocation.longitude })
      mapRef.current.setZoom(17)
    }
  }

  // Render error state
  if (mapStatus === "error") {
    return (
      <GlassCard variant="elevated" className={cn("overflow-hidden p-0", className)}>
        <div className="flex h-[450px] flex-col items-center justify-center gap-4 p-8 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-500/20">
            <AlertTriangle className="h-8 w-8 text-red-400" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">Map Loading Error</h3>
            <p className="mt-2 max-w-md text-sm text-white/60">{errorMessage}</p>
          </div>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 rounded-lg bg-white/10 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-white/20"
          >
            Retry
          </button>
        </div>
      </GlassCard>
    )
  }

  return (
    <GlassCard variant="elevated" className={cn("overflow-hidden p-0", className)}>
      <div className="relative h-full w-full" style={{ minHeight: 450 }}>
        {/* Loading state */}
        {(mapStatus === "loading" || !isApiLoaded) && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-background">
            <div className="flex flex-col items-center gap-3">
              <Loader2 className="h-10 w-10 animate-spin text-primary" />
              <span className="text-sm text-muted-foreground">Loading Google Maps...</span>
            </div>
          </div>
        )}

        {/* Map container */}
        <div ref={mapContainerRef} className="h-full w-full" style={{ minHeight: 450 }} />

        {/* Map controls */}
        <div className="absolute right-4 top-4 z-[400] flex flex-col gap-2">
          <button
            onClick={handleZoomIn}
            className="flex h-10 w-10 items-center justify-center rounded-lg bg-black/70 text-white backdrop-blur-sm transition-colors hover:bg-black/80"
            aria-label="Zoom in"
          >
            <ZoomIn className="h-5 w-5" />
          </button>
          <button
            onClick={handleZoomOut}
            className="flex h-10 w-10 items-center justify-center rounded-lg bg-black/70 text-white backdrop-blur-sm transition-colors hover:bg-black/80"
            aria-label="Zoom out"
          >
            <ZoomOut className="h-5 w-5" />
          </button>
          <button
            onClick={handleRecenter}
            className="flex h-10 w-10 items-center justify-center rounded-lg bg-black/70 text-white backdrop-blur-sm transition-colors hover:bg-black/80"
            aria-label="Recenter on location"
          >
            <Locate className="h-5 w-5" />
          </button>
        </div>

        {/* Map style switcher */}
        <div className="absolute bottom-4 right-4 z-[400]">
          <div className="flex overflow-hidden rounded-lg bg-black/70 backdrop-blur-sm">
            {(["satellite", "roadmap", "hybrid", "terrain"] as const).map((style) => (
              <button
                key={style}
                onClick={() => setMapStyle(style)}
                className={cn(
                  "px-3 py-2 text-xs font-medium capitalize transition-colors",
                  mapStyle === style ? "bg-white/20 text-white" : "text-white/70 hover:bg-white/10 hover:text-white"
                )}
              >
                {style}
              </button>
            ))}
          </div>
        </div>

        {/* Legend */}
        <div className="absolute bottom-4 left-4 z-[400] rounded-lg bg-black/70 p-3 backdrop-blur-sm">
          <div className="flex flex-col gap-2 text-xs text-white">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-red-500" />
              <span>Your Location</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-emerald-500" />
              <span>Ambulance</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-blue-500" />
              <span>Hospital</span>
            </div>
          </div>
        </div>

        {/* Status indicator */}
        {userLocation && (
          <div className="absolute left-4 top-4 z-[400] flex items-center gap-2 rounded-lg bg-black/70 px-3 py-2 backdrop-blur-sm">
            <div className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            <span className="text-xs font-medium text-white">GPS Active</span>
          </div>
        )}
      </div>
    </GlassCard>
  )
}
