"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useParams, useRouter } from "next/navigation"
import { ArrowLeft, Calendar, Check, MapPin, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Calendar as CalendarComponent } from "@/components/ui/calendar"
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

export default function BookingPage() {
  const router = useRouter()
  const params = useParams()
  const id = Array.isArray(params.id) ? params.id[0] : params.id

  const [photographer, setPhotographer] = useState<Photographer | null>(null)
  const [loading, setLoading] = useState(true)
  const [date, setDate] = useState<Date | undefined>(undefined)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isBooked, setIsBooked] = useState(false)

  useEffect(() => {
    if (!id) {
      setLoading(false)
      return
    }

    async function loadPhotographer() {
      try {
        const response = await fetch("/api/photographers")
        const data = await response.json()

        if (response.ok) {
          const selectedPhotographer = data.find(
            (item: Photographer) => String(item.id) === String(id)
          )
          setPhotographer(selectedPhotographer || null)
        }
      } catch (error) {
        console.error("Failed to load photographer", error)
      } finally {
        setLoading(false)
      }
    }

    loadPhotographer()
  }, [id])

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault()

    const savedUser = localStorage.getItem("user")

    if (!savedUser) {
      alert("Please log in first")
      router.push("/login")
      return
    }

    const user = JSON.parse(savedUser)

    if (user.role !== "client") {
      alert("Only clients can make bookings")
      return
    }

    if (!date || !photographer) {
      alert("Please select a booking date")
      return
    }

    setIsSubmitting(true)

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          clientId: user.id,
          photographerId: Number(photographer.id),
          bookingDate: date.toISOString(),
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        alert(data.error || "Failed to create booking")
        return
      }

      setIsBooked(true)
    } catch (error) {
      alert("Something went wrong")
    } finally {
      setIsSubmitting(false)
    }
  }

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

  const estimatedPrice = photographer.priceRange.min

  if (isBooked) {
    return (
      <div className="min-h-screen flex flex-col">
        <SiteHeader />
        <main className="flex-1 flex items-center justify-center p-6">
          <Card className="w-full max-w-md text-center">
            <CardContent className="pt-10 pb-8">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Check className="h-8 w-8 text-primary" />
              </div>

              <h2 className="mb-2 text-2xl font-bold">Booking Confirmed</h2>
              <p className="mb-6 text-muted-foreground">
                Your booking request has been sent to {photographer.name}.
              </p>

              <div className="mb-6 rounded-lg bg-muted p-4 text-left">
                <div className="mb-3 flex items-center gap-3">
                  <Image
                    src={photographer.coverImage || "/placeholder.svg"}
                    alt={photographer.name}
                    width={56}
                    height={56}
                    className="rounded-lg object-cover"
                  />
                  <div>
                    <p className="font-medium">{photographer.name}</p>
                    <p className="text-sm text-muted-foreground">Booking request submitted</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  {date?.toLocaleDateString()}
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <Button asChild>
                  <Link href="/dashboard/client">View My Bookings</Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link href="/photographers">Browse More Photographers</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </main>
        <SiteFooter />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />

      <main className="flex-1">
        <div className="mx-auto max-w-4xl px-6 py-8 lg:px-8">
          <div className="mb-8">
            <Button variant="ghost" size="sm" asChild className="mb-4">
              <Link href={`/photographers/${photographer.id}`}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Profile
              </Link>
            </Button>

            <h1 className="text-3xl font-bold">Book a Session</h1>
            <p className="mt-2 text-muted-foreground">
              Select a date and send a booking request.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <form onSubmit={handleSubmit} className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Select Date</CardTitle>
                    <CardDescription>
                      Choose your preferred booking date.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <CalendarComponent
                      mode="single"
                      selected={date}
                      onSelect={setDate}
                      disabled={(day) => day < new Date()}
                      className="rounded-md border"
                    />
                  </CardContent>
                </Card>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full"
                  disabled={!date || isSubmitting}
                >
                  {isSubmitting ? "Processing..." : "Confirm Booking"}
                </Button>
              </form>
            </div>

            <div>
              <Card className="sticky top-24">
                <CardHeader>
                  <CardTitle>Booking Summary</CardTitle>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Image
                      src={photographer.coverImage || "/placeholder.svg"}
                      alt={photographer.name}
                      width={56}
                      height={56}
                      className="rounded-lg object-cover"
                    />
                    <div>
                      <p className="font-medium">{photographer.name}</p>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                        {photographer.rating}
                        <span className="mx-1">·</span>
                        <MapPin className="h-3.5 w-3.5" />
                        {photographer.location}
                      </div>
                    </div>
                  </div>

                  {date && (
                    <div className="border-t border-border pt-4">
                      <div className="flex items-center justify-between text-sm">
                        <span className="flex items-center gap-2 text-muted-foreground">
                          <Calendar className="h-4 w-4" />
                          Date
                        </span>
                        <span className="font-medium">{date.toLocaleDateString()}</span>
                      </div>
                    </div>
                  )}

                  <div className="border-t border-border pt-4">
                    <div className="flex items-baseline justify-between">
                      <span className="text-muted-foreground">Starting Price</span>
                      <span className="text-2xl font-bold">
                        ${estimatedPrice.toLocaleString()}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Final price depends on the session details.
                    </p>
                  </div>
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