"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useParams } from "next/navigation"
import { ArrowLeft, Calendar, MapPin, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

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

type Review = {
  id: number
  name: string
  avatar: string
  rating: number
  date: string
  text: string
}

export default function PhotographerProfilePage() {
  const params = useParams()
  const id = Array.isArray(params.id) ? params.id[0] : params.id

  const [photographer, setPhotographer] = useState<Photographer | null>(null)
  const [reviews, setReviews] = useState<Review[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!id) {
      setLoading(false)
      return
    }

    async function loadPageData() {
      try {
        const photographerResponse = await fetch("/api/photographers")
        if (!photographerResponse.ok) {
          setLoading(false)
          return
        }

        const photographerData = await photographerResponse.json()

        const selectedPhotographer = photographerData.find(
          (item: Photographer) => String(item.id) === String(id)
        )

        if (!selectedPhotographer) {
          setPhotographer(null)
          setLoading(false)
          return
        }

        setPhotographer(selectedPhotographer)

        const reviewsResponse = await fetch(
          `/api/reviews?photographerId=${selectedPhotographer.id}`
        )

        if (reviewsResponse.ok) {
          const reviewsData = await reviewsResponse.json()
          setReviews(reviewsData)
        } else {
          setReviews([])
        }
      } catch (error) {
        console.error("Failed to load photographer page", error)
      } finally {
        setLoading(false)
      }
    }

    loadPageData()
  }, [id])

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <SiteHeader />
        <main className="flex-1 flex items-center justify-center">
          <p className="text-muted-foreground">Loading photographer...</p>
        </main>
        <SiteFooter />
      </div>
    )
  }

  if (!photographer) {
    return (
      <div className="min-h-screen flex flex-col">
        <SiteHeader />
        <main className="flex-1 flex items-center justify-center">
          <p className="text-muted-foreground">Photographer not found.</p>
        </main>
        <SiteFooter />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />

      <main className="flex-1">
        <div className="relative h-72 overflow-hidden">
          <Image
            src={photographer.coverImage || "/placeholder.svg"}
            alt={photographer.name}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/30" />
        </div>

        <div className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
          <Button variant="ghost" size="sm" asChild className="mb-4">
            <Link href="/photographers">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to photographers
            </Link>
          </Button>

          <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <h1 className="text-4xl font-bold tracking-tight text-foreground">
                {photographer.name}
              </h1>

              <div className="mt-3 flex flex-wrap items-center gap-4 text-muted-foreground">
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {photographer.location}
                </div>

                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  {photographer.rating} ({photographer.reviewCount} reviews)
                </div>
              </div>
            </div>

            <Button size="lg" asChild>
              <Link href={`/booking/${photographer.id}`}>
                <Calendar className="mr-2 h-4 w-4" />
                Book Now
              </Link>
            </Button>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            <div className="space-y-8 lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>About</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="leading-7 text-muted-foreground">
                    {photographer.bio || "No biography added yet."}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Portfolio</CardTitle>
                </CardHeader>
                <CardContent>
                  {photographer.portfolio.length > 0 ? (
                    <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
                      {photographer.portfolio.map((image, index) => (
                        <div
                          key={index}
                          className="relative aspect-[4/3] overflow-hidden rounded-lg"
                        >
                          <Image
                            src={image}
                            alt={`Portfolio ${index + 1}`}
                            fill
                            className="object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground">
                      No portfolio images yet.
                    </p>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Reviews</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {reviews.length > 0 ? (
                    reviews.map((review) => (
                      <div key={review.id} className="flex gap-4">
                        <Image
                          src={review.avatar || "/placeholder.svg"}
                          alt={review.name}
                          width={48}
                          height={48}
                          className="shrink-0 rounded-full"
                        />
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <h4 className="font-medium text-foreground">
                              {review.name}
                            </h4>
                            <span className="text-sm text-muted-foreground">
                              {new Date(review.date).toLocaleDateString()}
                            </span>
                          </div>

                          <div className="my-1 flex gap-0.5">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star
                                key={star}
                                className={`h-4 w-4 ${
                                  star <= review.rating
                                    ? "fill-yellow-400 text-yellow-400"
                                    : "text-muted"
                                }`}
                              />
                            ))}
                          </div>

                          <p className="text-sm text-muted-foreground">
                            {review.text}
                          </p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-muted-foreground">
                      No reviews yet.
                    </p>
                  )}
                </CardContent>
              </Card>
            </div>

            <div>
              <Card className="sticky top-24">
                <CardHeader>
                  <CardTitle>Book a Session</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-end justify-between">
                    <span className="text-4xl font-bold text-foreground">
                      ${photographer.priceRange.min}
                    </span>
                    <span className="text-muted-foreground">starting price</span>
                  </div>

                  <div>
                    <h3 className="mb-2 font-medium text-foreground">Services</h3>
                    <div className="flex flex-wrap gap-2">
                      {photographer.specialty.map((service) => (
                        <Badge key={service} variant="secondary">
                          {service}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <Button className="w-full" size="lg" asChild>
                    <Link href={`/booking/${photographer.id}`}>
                      <Calendar className="mr-2 h-4 w-4" />
                      Request Booking
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}