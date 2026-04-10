export interface Photographer {
  id: string
  name: string
  location: string
  avatar: string
  coverImage: string
  specialty: string[]
  rating: number
  reviewCount: number
  priceRange: {
    min: number
    max: number
  }
  bio: string
  portfolio: string[]
  availability: string[]
  userId: number
}

export interface Booking {
  id: number
  clientId: number
  photographerId: number
  bookingDate: string
  status: "pending" | "confirmed" | "completed" | "cancelled"
  photographerName?: string
  clientName?: string
}