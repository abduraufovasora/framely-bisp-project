"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Calendar, Camera, CheckCircle, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { BookingCard } from "@/components/booking-card"
import type { Booking } from "@/lib/data"

export default function ClientDashboardPage() {
  const [bookings, setBookings] = useState<Booking[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadBookings() {
      const savedUser = localStorage.getItem("user")

      if (!savedUser) {
        setLoading(false)
        return
      }

      const user = JSON.parse(savedUser)

      try {
        const response = await fetch(`/api/client-bookings?clientId=${user.id}`)
        const data = await response.json()

        if (response.ok) {
          setBookings(data)
        }
      } catch (error) {
        console.error("Failed to load bookings", error)
      } finally {
        setLoading(false)
      }
    }

    loadBookings()
  }, [])

  const upcomingBookings = bookings.filter(
    (booking) => booking.status === "pending" || booking.status === "confirmed"
  )

  const pastBookings = bookings.filter(
    (booking) => booking.status === "completed" || booking.status === "cancelled"
  )

  const stats = [
    {
      title: "Upcoming Sessions",
      value: upcomingBookings.length,
      icon: Calendar,
      color: "text-primary",
    },
    {
      title: "Pending Approval",
      value: bookings.filter((booking) => booking.status === "pending").length,
      icon: Clock,
      color: "text-yellow-600",
    },
    {
      title: "Completed",
      value: bookings.filter((booking) => booking.status === "completed").length,
      icon: CheckCircle,
      color: "text-green-600",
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
                My Bookings
              </h1>
              <p className="mt-1 text-muted-foreground">
                Manage your photography sessions
              </p>
            </div>

            <Button asChild>
              <Link href="/photographers">
                <Camera className="mr-2 h-4 w-4" />
                Book New Session
              </Link>
            </Button>
          </div>

          <div className="mb-8 grid gap-4 sm:grid-cols-3">
            {stats.map((stat) => (
              <Card key={stat.title}>
                <CardContent className="flex items-center gap-4 p-6">
                  <div className={`rounded-full bg-muted p-3 ${stat.color}`}>
                    <stat.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.title}</p>
                    <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Tabs defaultValue="upcoming" className="space-y-6">
            <TabsList>
              <TabsTrigger value="upcoming">
                Upcoming ({upcomingBookings.length})
              </TabsTrigger>
              <TabsTrigger value="past">
                Past ({pastBookings.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="upcoming" className="space-y-4">
              {loading ? (
                <p className="text-sm text-muted-foreground">Loading bookings...</p>
              ) : upcomingBookings.length > 0 ? (
                upcomingBookings.map((booking) => (
                  <BookingCard key={booking.id} booking={booking} variant="client" />
                ))
              ) : (
                <Card>
                  <CardContent className="flex flex-col items-center justify-center py-16">
                    <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                      <Calendar className="h-8 w-8 text-muted-foreground" />
                    </div>
                    <h3 className="text-lg font-medium text-foreground">
                      No upcoming bookings
                    </h3>
                    <p className="mt-1 text-center text-muted-foreground">
                      Find a photographer and book your first session
                    </p>
                    <Button className="mt-4" asChild>
                      <Link href="/photographers">Browse Photographers</Link>
                    </Button>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="past" className="space-y-4">
              {loading ? (
                <p className="text-sm text-muted-foreground">Loading bookings...</p>
              ) : pastBookings.length > 0 ? (
                pastBookings.map((booking) => (
                  <BookingCard key={booking.id} booking={booking} variant="client" />
                ))
              ) : (
                <Card>
                  <CardContent className="flex flex-col items-center justify-center py-16">
                    <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                      <CheckCircle className="h-8 w-8 text-muted-foreground" />
                    </div>
                    <h3 className="text-lg font-medium text-foreground">
                      No past bookings
                    </h3>
                    <p className="mt-1 text-muted-foreground">
                      Your completed sessions will appear here
                    </p>
                  </CardContent>
                </Card>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}