"use client"

import { useEffect, useState } from "react"
import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { PhotographerCard } from "@/components/photographer-card"

type Photographer = {
  id: string
  name: string
  location: string
  avatar: string
  coverImage: string
  specialty: string[]
  availability: string[]
  priceRange: {
    min: number
    max: number
  }
  rating: number
  reviewCount: number
  portfolio: string[]
  bio: string
  userId: number
}

export default function PhotographersPage() {
  const [photographers, setPhotographers] = useState<Photographer[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState("rating")
  const [minRating, setMinRating] = useState("all")

  useEffect(() => {
    async function loadPhotographers() {
      try {
        const response = await fetch("/api/photographers")
        const data = await response.json()

        if (response.ok) {
          setPhotographers(data)
        }
      } catch (error) {
        console.error("Failed to load photographers", error)
      } finally {
        setLoading(false)
      }
    }

    loadPhotographers()
  }, [])

  const filteredPhotographers = [...photographers]
    .filter((photographer) => {
      if (!searchQuery) return true

      const query = searchQuery.toLowerCase()

      return (
        photographer.name.toLowerCase().includes(query) ||
        photographer.location.toLowerCase().includes(query) ||
        photographer.specialty.some((item) =>
          item.toLowerCase().includes(query)
        )
      )
    })
    .filter((photographer) => {
      if (minRating === "all") return true
      return photographer.rating >= Number(minRating)
    })
    .sort((a, b) => {
      if (sortBy === "rating") return b.rating - a.rating
      if (sortBy === "reviews") return b.reviewCount - a.reviewCount
      if (sortBy === "price-low") return a.priceRange.min - b.priceRange.min
      if (sortBy === "price-high") return b.priceRange.min - a.priceRange.min
      return 0
    })

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />

      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight text-foreground">
              Browse Photographers
            </h1>
            <p className="mt-2 text-muted-foreground">
              Find the right photographer for your session in Tashkent
            </p>
          </div>

          <div className="mb-8 flex flex-col gap-4 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by name, location, or specialty"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                className="pl-10"
              />
            </div>

            <Select value={minRating} onValueChange={setMinRating}>
              <SelectTrigger className="w-full sm:w-44">
                <SelectValue placeholder="Minimum rating" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Any Rating</SelectItem>
                <SelectItem value="4.5">4.5+ Stars</SelectItem>
                <SelectItem value="4.0">4.0+ Stars</SelectItem>
                <SelectItem value="3.5">3.5+ Stars</SelectItem>
              </SelectContent>
            </Select>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full sm:w-44">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="rating">Top Rated</SelectItem>
                <SelectItem value="reviews">Most Reviews</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {loading ? (
            <p className="text-sm text-muted-foreground">
              Loading photographers...
            </p>
          ) : filteredPhotographers.length > 0 ? (
            <>
              <p className="mb-4 text-sm text-muted-foreground">
                {filteredPhotographers.length} photographer
                {filteredPhotographers.length !== 1 ? "s" : ""} found
              </p>

              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {filteredPhotographers.map((photographer) => (
                  <PhotographerCard
                    key={photographer.id}
                    photographer={photographer}
                  />
                ))}
              </div>
            </>
          ) : (
            <div className="py-16 text-center">
              <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-muted">
                <Search className="h-10 w-10 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-medium text-foreground">
                No photographers found
              </h3>
              <p className="mt-2 text-muted-foreground">
                Try changing your search or filter settings
              </p>
            </div>
          )}
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}