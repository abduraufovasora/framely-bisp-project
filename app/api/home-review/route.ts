import { NextResponse } from "next/server"
import prisma from "@/lib/prisma"

export async function GET() {
  try {
    const review = await prisma.review.findFirst({
      include: {
        client: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    })

    if (!review) {
      return NextResponse.json(null)
    }

    return NextResponse.json({
      id: review.id,
      name: review.client.name,
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(
        review.client.name
      )}&background=random`,
      rating: review.rating,
      date: review.createdAt,
      text: review.comment || "Great experience!",
    })
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch homepage review" },
      { status: 500 }
    )
  }
}