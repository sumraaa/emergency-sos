"use client"

import { useState, useCallback, useEffect, useRef } from "react"

export interface GeolocationData {
  latitude: number
  longitude: number
  accuracy: number
  speed: number | null
  heading: number | null
  timestamp: number
  address?: string
}

interface UseGeolocationReturn {
  location: GeolocationData | null
  error: string | null
  isLoading: boolean
  isTracking: boolean
  requestLocation: () => Promise<GeolocationData | null>
  startTracking: () => void
  stopTracking: () => void
}

export function useGeolocation(): UseGeolocationReturn {
  const [location, setLocation] = useState<GeolocationData | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isTracking, setIsTracking] = useState(false)
  const watchIdRef = useRef<number | null>(null)

  const processPosition = useCallback(
    async (position: GeolocationPosition): Promise<GeolocationData> => {
      const data: GeolocationData = {
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        accuracy: position.coords.accuracy,
        speed: position.coords.speed,
        heading: position.coords.heading,
        timestamp: position.timestamp,
      }

      // Try to get address using reverse geocoding
      try {
        const response = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=json&lat=${data.latitude}&lon=${data.longitude}`
        )
        const addressData = await response.json()
        if (addressData.display_name) {
          data.address = addressData.display_name
        }
      } catch {
        // Geocoding failed, continue without address
      }

      return data
    },
    []
  )

  const requestLocation = useCallback(async (): Promise<GeolocationData | null> => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser")
      return null
    }

    setIsLoading(true)
    setError(null)

    return new Promise((resolve) => {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const data = await processPosition(position)
          setLocation(data)
          setIsLoading(false)
          resolve(data)
        },
        (err) => {
          let errorMessage = "Failed to get location"
          switch (err.code) {
            case err.PERMISSION_DENIED:
              errorMessage = "Location permission denied. Please enable location access."
              break
            case err.POSITION_UNAVAILABLE:
              errorMessage = "Location information unavailable"
              break
            case err.TIMEOUT:
              errorMessage = "Location request timed out"
              break
          }
          setError(errorMessage)
          setIsLoading(false)
          resolve(null)
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0,
        }
      )
    })
  }, [processPosition])

  const startTracking = useCallback(() => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser")
      return
    }

    setIsTracking(true)
    setError(null)

    watchIdRef.current = navigator.geolocation.watchPosition(
      async (position) => {
        const data = await processPosition(position)
        setLocation(data)
      },
      (err) => {
        let errorMessage = "Tracking failed"
        switch (err.code) {
          case err.PERMISSION_DENIED:
            errorMessage = "Location permission denied"
            break
          case err.POSITION_UNAVAILABLE:
            errorMessage = "Location unavailable"
            break
          case err.TIMEOUT:
            errorMessage = "Location request timed out"
            break
        }
        setError(errorMessage)
      },
      {
        enableHighAccuracy: true,
        timeout: 5000,
        maximumAge: 0,
      }
    )
  }, [processPosition])

  const stopTracking = useCallback(() => {
    if (watchIdRef.current !== null) {
      navigator.geolocation.clearWatch(watchIdRef.current)
      watchIdRef.current = null
    }
    setIsTracking(false)
  }, [])

  useEffect(() => {
    return () => {
      if (watchIdRef.current !== null) {
        navigator.geolocation.clearWatch(watchIdRef.current)
      }
    }
  }, [])

  return {
    location,
    error,
    isLoading,
    isTracking,
    requestLocation,
    startTracking,
    stopTracking,
  }
}
