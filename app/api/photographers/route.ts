import { NextResponse } from "next/server"
import prisma from "@/lib/prisma"

export async function GET() {
  try {
    const photographers = await prisma.photographer.findMany({
      include: {
        user: true,
        reviews: true,
        portfolio: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    })

    const result = photographers.map((p) => ({
      id: String(p.id),
      name: p.user.name,
      location: "Tashkent",
      avatar: "/placeholder.svg",
      coverImage:
        p.portfolio.length > 0
          ? p.portfolio[0].imageUrl
          : "/placeholder.svg",
      specialty: ["General"],
      availability: [],
      priceRange: {
        min: p.price,
        max: p.price,
      },
      rating: p.rating ?? 0,
      reviewCount: p.reviews.length,
      portfolio: p.portfolio.map((item) => item.imageUrl),
      bio: p.bio ?? "",
      userId: p.userId,
    }))

    return NextResponse.json(result)
  } catch (error) {
    console.error("API ERROR:", error)
    return NextResponse.json(
      { error: "Failed to fetch photographers" },
      { status: 500 }
    )
  }
}