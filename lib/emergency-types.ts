export interface Hospital {
  id: string
  name: string
  latitude: number
  longitude: number
  distance: number
  eta: number
  capacity: {
    total: number
    available: number
    icu: number
    emergency: number
  }
  specialties: string[]
  rating: number
}

export interface Ambulance {
  id: string
  callSign: string
  latitude: number
  longitude: number
  distance: number
  eta: number
  status: "available" | "en-route" | "on-scene" | "transporting"
  type: "basic" | "advanced" | "critical"
  crew: number
}

export interface EmergencyRequest {
  id: string
  latitude: number
  longitude: number
  accuracy: number
  speed: number | null
  heading: number | null
  timestamp: string
  nearestHospitals: Hospital[]
  nearestAmbulances: Ambulance[]
  fastestRoute: RouteInfo | null
  status: "pending" | "dispatched" | "en-route" | "arrived" | "transporting" | "completed"
}

export interface RouteInfo {
  distance: number
  duration: number
  polyline: string
  steps: RouteStep[]
}

export interface RouteStep {
  instruction: string
  distance: number
  duration: number
}

export interface EmergencyStatus {
  isActive: boolean
  request: EmergencyRequest | null
  assignedAmbulance: Ambulance | null
  targetHospital: Hospital | null
  currentEta: number
  statusMessage: string
}

// Mock data generators for demo
export function generateMockHospitals(lat: number, lng: number): Hospital[] {
  const hospitals: Hospital[] = [
    {
      id: "h1",
      name: "City General Hospital",
      latitude: lat + 0.015,
      longitude: lng + 0.012,
      distance: 2.1,
      eta: 8,
      capacity: { total: 500, available: 45, icu: 12, emergency: 8 },
      specialties: ["Trauma", "Cardiology", "Neurology"],
      rating: 4.5,
    },
    {
      id: "h2",
      name: "St. Mary's Medical Center",
      latitude: lat - 0.008,
      longitude: lng + 0.02,
      distance: 2.8,
      eta: 11,
      capacity: { total: 350, available: 28, icu: 8, emergency: 5 },
      specialties: ["Emergency", "Pediatrics", "Orthopedics"],
      rating: 4.7,
    },
    {
      id: "h3",
      name: "University Hospital",
      latitude: lat + 0.025,
      longitude: lng - 0.01,
      distance: 3.5,
      eta: 14,
      capacity: { total: 800, available: 92, icu: 24, emergency: 15 },
      specialties: ["Trauma", "Burns", "Transplant", "Research"],
      rating: 4.8,
    },
  ]
  return hospitals
}

export function generateMockAmbulances(lat: number, lng: number): Ambulance[] {
  const ambulances: Ambulance[] = [
    {
      id: "a1",
      callSign: "MEDIC-01",
      latitude: lat + 0.005,
      longitude: lng - 0.003,
      distance: 0.8,
      eta: 3,
      status: "available",
      type: "advanced",
      crew: 2,
    },
    {
      id: "a2",
      callSign: "RESCUE-07",
      latitude: lat - 0.012,
      longitude: lng + 0.008,
      distance: 1.5,
      eta: 5,
      status: "available",
      type: "critical",
      crew: 3,
    },
    {
      id: "a3",
      callSign: "MEDIC-15",
      latitude: lat + 0.018,
      longitude: lng + 0.015,
      distance: 2.4,
      eta: 8,
      status: "en-route",
      type: "basic",
      crew: 2,
    },
  ]
  return ambulances
}
