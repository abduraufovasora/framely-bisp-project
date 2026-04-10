"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Shield, Users, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { PhotographerCard } from "@/components/photographer-card"

const features = [
  {
    icon: Search,
    title: "Find Your Perfect Match",
    description: "Browse photographer profiles and choose the one that fits your needs.",
  },
  {
    icon: Shield,
    title: "Simple Booking",
    description: "Send booking requests through the platform in a clear and easy way.",
  },
  {
    icon: Users,
    title: "Direct Connection",
    description: "Clients and photographers can connect through one platform.",
  },
]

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

export default function HomePage() {
  const [photographers, setPhotographers] = useState<Photographer[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadPhotographers() {
      try {
        const response = await fetch("/api/photographers")
        const data = await response.json()

        if (response.ok) {
          const sortedPhotographers = [...data].sort((a, b) => b.rating - a.rating)
          setPhotographers(sortedPhotographers.slice(0, 3))
        }
      } catch (error) {
        console.error("Failed to load photographers", error)
      } finally {
        setLoading(false)
      }
    }

    loadPhotographers()
  }, [])

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />

      <main className="flex-1">
        <section className="relative overflow-hidden py-20 lg:py-32">
          <div className="absolute inset-0 -z-10">
            <Image
              src="https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=1920&h=1080&fit=crop"
              alt="Photography background"
              fill
              className="object-cover opacity-10"
              priority
            />
          </div>

          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
                Capture Your Moments with Professional Photographers
              </h1>
              <p className="mt-6 text-lg text-muted-foreground">
                Find photographers in Tashkent, explore their portfolios, and book the right person for your event.
              </p>
              <div className="mt-10">
                <Button size="lg" asChild>
                  <Link href="/photographers">
                    Browse Photographers
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-muted/50">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="flex items-end justify-between mb-10">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-foreground">
                  Featured Photographers
                </h2>
                <p className="mt-2 text-muted-foreground">
                  Top-rated photographers available on the platform
                </p>
              </div>

              <Button variant="ghost" asChild className="hidden sm:flex">
                <Link href="/photographers">
                  View all
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>

            {loading ? (
              <p className="text-sm text-muted-foreground">Loading photographers...</p>
            ) : photographers.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {photographers.map((photographer) => (
                  <PhotographerCard key={photographer.id} photographer={photographer} />
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">No photographers available yet.</p>
            )}

            <div className="mt-8 text-center sm:hidden">
              <Button variant="outline" asChild>
                <Link href="/photographers">
                  View all photographers
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Why Choose Framely
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                The platform helps clients find and book photographers more easily.
              </p>
            </div>

            <div className="mt-16 grid gap-8 md:grid-cols-3">
              {features.map((feature) => (
                <div key={feature.title} className="rounded-2xl border border-border bg-card p-8">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mt-6 text-lg font-semibold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}