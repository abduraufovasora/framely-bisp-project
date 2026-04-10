"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { Calendar, Camera, CheckCircle, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { BookingCard } from "@/components/booking-card"
import type { Booking } from "@/lib/data"

type User = {
  id: number
  name: string
  email: string
  role: string
}

export default function PhotographerDashboardPage() {
  const [user, setUser] = useState<User | null>(null)

  const [bio, setBio] = useState("")
  const [price, setPrice] = useState("")
  const [profileMessage, setProfileMessage] = useState("")
  const [profileLoading, setProfileLoading] = useState(false)

  const [bookings, setBookings] = useState<Booking[]>([])
  const [bookingsLoading, setBookingsLoading] = useState(true)

  const [portfolioInput, setPortfolioInput] = useState("")
  const [portfolio, setPortfolio] = useState<string[]>([])
  const [portfolioIds, setPortfolioIds] = useState<number[]>([])

  useEffect(() => {
    const savedUser = localStorage.getItem("user")

    if (!savedUser) {
      setBookingsLoading(false)
      return
    }

    const parsedUser = JSON.parse(savedUser)
    setUser(parsedUser)

    loadProfile(parsedUser.id)
    loadBookings(parsedUser.id)
    loadPortfolio(parsedUser.id)
  }, [])

  async function loadProfile(userId: number) {
    try {
      const response = await fetch(`/api/photographer-profile?userId=${userId}`)
      const data = await response.json()

      if (response.ok && data) {
        setBio(data.bio ?? "")
        setPrice(data.price != null ? String(data.price) : "")
      }
    } catch (error) {
      console.error("Failed to load profile", error)
    }
  }

  async function loadBookings(userId: number) {
    try {
      const response = await fetch(`/api/photographer-bookings?photographerUserId=${userId}`)
      const data = await response.json()

      if (response.ok) {
        setBookings(data)
      }
    } catch (error) {
      console.error("Failed to load bookings", error)
    } finally {
      setBookingsLoading(false)
    }
  }

  async function loadPortfolio(userId: number) {
    try {
      const profileResponse = await fetch(`/api/photographer-profile?userId=${userId}`)
      const profileData = await profileResponse.json()

      if (!profileData?.id) return

      const response = await fetch(`/api/portfolio?photographerId=${profileData.id}`)
      const data = await response.json()

      if (response.ok) {
        setPortfolio(data.map((item: { imageUrl: string }) => item.imageUrl))
        setPortfolioIds(data.map((item: { id: number }) => item.id))
      }
    } catch (error) {
      console.error("Failed to load portfolio", error)
    }
  }

  async function handleSaveProfile() {
    if (!user) return

    if (!price || isNaN(Number(price))) {
      setProfileMessage("Please enter a valid price")
      return
    }

    setProfileLoading(true)
    setProfileMessage("")

    try {
      const response = await fetch("/api/photographer-profile", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          bio,
          price: Number(price),
          userId: user.id,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        setProfileMessage(data.error || "Failed to save profile")
        return
      }

      setProfileMessage("Profile saved successfully")
    } catch (error) {
      setProfileMessage("Something went wrong")
    } finally {
      setProfileLoading(false)
    }
  }

  async function handleStatusChange(id: number, status: Booking["status"]) {
    try {
      const response = await fetch("/api/bookings", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          bookingId: id,
          status,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        console.error(data.error || "Failed to update booking")
        return
      }

      setBookings((prev) =>
        prev.map((booking) =>
          booking.id === id ? { ...booking, status } : booking
        )
      )
    } catch (error) {
      console.error("Failed to update booking", error)
    }
  }

  async function handleAddPortfolioImage() {
    if (!user || !portfolioInput.trim()) return

    try {
      const profileResponse = await fetch(`/api/photographer-profile?userId=${user.id}`)
      const profileData = await profileResponse.json()

      if (!profileData?.id) {
        alert("Please save your photographer profile first")
        return
      }

      const response = await fetch("/api/portfolio", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          photographerId: profileData.id,
          imageUrl: portfolioInput,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        alert(data.error || "Failed to save image")
        return
      }

      setPortfolioInput("")
      loadPortfolio(user.id)
    } catch (error) {
      alert("Something went wrong")
    }
  }

  async function handleRemoveImage(index: number) {
    try {
      const portfolioId = portfolioIds[index]
      if (!portfolioId) return

      const response = await fetch(`/api/portfolio?portfolioId=${portfolioId}`, {
        method: "DELETE",
      })

      if (!response.ok) {
        alert("Failed to delete image")
        return
      }

      setPortfolio((prev) => prev.filter((_, i) => i !== index))
      setPortfolioIds((prev) => prev.filter((_, i) => i !== index))
    } catch (error) {
      alert("Something went wrong")
    }
  }

  const upcomingBookings = bookings.filter(
    (booking) => booking.status === "pending" || booking.status === "confirmed"
  )

  const completedBookings = bookings.filter(
    (booking) => booking.status === "completed" || booking.status === "cancelled"
  )

  const stats = [
    {
      title: "Upcoming Sessions",
      value: upcomingBookings.length,
      icon: Calendar,
    },
    {
      title: "Completed Sessions",
      value: bookings.filter((booking) => booking.status === "completed").length,
      icon: CheckCircle,
    },
    {
      title: "Portfolio Images",
      value: portfolio.length,
      icon: Camera,
    },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-muted/30">
      <SiteHeader />

      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-foreground">
                Photographer Dashboard
              </h1>
              <p className="mt-1 text-muted-foreground">
                Manage your profile, bookings, and portfolio
              </p>
            </div>

            <div>
              <p className="text-sm font-medium text-foreground">
                {user?.name || "Photographer"}
              </p>
              <p className="text-xs text-muted-foreground">{user?.email || ""}</p>
            </div>
          </div>

          <div className="mb-8 grid gap-4 sm:grid-cols-3">
            {stats.map((stat) => (
              <Card key={stat.title}>
                <CardContent className="flex items-center gap-4 p-6">
                  <div className="rounded-full bg-muted p-3">
                    <stat.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.title}</p>
                    <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Tabs defaultValue="profile" className="space-y-6">
            <TabsList>
              <TabsTrigger value="profile">Profile</TabsTrigger>
              <TabsTrigger value="bookings">Bookings</TabsTrigger>
              <TabsTrigger value="portfolio">Portfolio</TabsTrigger>
            </TabsList>

            <TabsContent value="profile">
              <Card>
                <CardHeader>
                  <CardTitle>Your Profile</CardTitle>
                  <CardDescription>
                    Add your bio and starting price
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-4">
                  <Input
                    placeholder="Starting price"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                  />

                  <Textarea
                    placeholder="Write about yourself"
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                  />

                  <Button onClick={handleSaveProfile} disabled={profileLoading}>
                    {profileLoading ? "Saving..." : "Save Profile"}
                  </Button>

                  {profileMessage && (
                    <p className="text-sm text-green-600">{profileMessage}</p>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="bookings" className="space-y-6">
              <div>
                <h2 className="mb-4 text-lg font-semibold text-foreground">
                  Upcoming Bookings
                </h2>

                {bookingsLoading ? (
                  <p className="text-sm text-muted-foreground">Loading bookings...</p>
                ) : upcomingBookings.length > 0 ? (
                  <div className="space-y-4">
                    {upcomingBookings.map((booking) => (
                      <BookingCard
                        key={booking.id}
                        booking={booking}
                        variant="photographer"
                        onStatusChange={handleStatusChange}
                      />
                    ))}
                  </div>
                ) : (
                  <Card>
                    <CardContent className="flex flex-col items-center justify-center py-12">
                      <Calendar className="mb-4 h-10 w-10 text-muted-foreground" />
                      <h3 className="text-lg font-medium text-foreground">
                        No upcoming bookings
                      </h3>
                      <p className="mt-1 text-muted-foreground">
                        New booking requests will appear here
                      </p>
                    </CardContent>
                  </Card>
                )}
              </div>

              <div>
                <h2 className="mb-4 text-lg font-semibold text-foreground">
                  Past Bookings
                </h2>

                {bookingsLoading ? (
                  <p className="text-sm text-muted-foreground">Loading bookings...</p>
                ) : completedBookings.length > 0 ? (
                  <div className="space-y-4">
                    {completedBookings.map((booking) => (
                      <BookingCard
                        key={booking.id}
                        booking={booking}
                        variant="photographer"
                        onStatusChange={handleStatusChange}
                      />
                    ))}
                  </div>
                ) : (
                  <Card>
                    <CardContent className="flex flex-col items-center justify-center py-12">
                      <CheckCircle className="mb-4 h-10 w-10 text-muted-foreground" />
                      <h3 className="text-lg font-medium text-foreground">
                        No past bookings
                      </h3>
                      <p className="mt-1 text-muted-foreground">
                        Completed sessions will appear here
                      </p>
                    </CardContent>
                  </Card>
                )}
              </div>
            </TabsContent>

            <TabsContent value="portfolio">
              <Card>
                <CardHeader>
                  <CardTitle>Manage Portfolio</CardTitle>
                  <CardDescription>
                    Add image links to show your work
                  </CardDescription>
                </CardHeader>

                <CardContent>
                  <div className="mb-6 space-y-3">
                    <Input
                      placeholder="Paste image URL here"
                      value={portfolioInput}
                      onChange={(e) => setPortfolioInput(e.target.value)}
                    />
                    <Button onClick={handleAddPortfolioImage}>Add Image</Button>
                  </div>

                  {portfolio.length > 0 ? (
                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                      {portfolio.map((image, index) => (
                        <div
                          key={index}
                          className="relative aspect-[4/3] overflow-hidden rounded-lg"
                        >
                          <Image
                            src={image}
                            alt={`Portfolio image ${index + 1}`}
                            fill
                            className="object-cover"
                          />
                          <button
                            onClick={() => handleRemoveImage(index)}
                            className="absolute right-2 top-2 rounded-full bg-red-500 p-1.5 text-white"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="py-12 text-center">
                      <Camera className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
                      <h3 className="text-lg font-medium text-foreground">
                        No images yet
                      </h3>
                      <p className="mt-1 text-muted-foreground">
                        Add image URLs to build your portfolio
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}