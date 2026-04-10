import { NextResponse } from "next/server"
import prisma from "@/lib/prisma"

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url)
    const clientId = searchParams.get("clientId")

    if (!clientId) {
      return NextResponse.json(
        { error: "clientId is required" },
        { status: 400 }
      )
    }

    const bookings = await prisma.booking.findMany({
      where: {
        clientId: Number(clientId),
      },
      include: {
        photographer: {
          include: {
            user: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    })

    const formattedBookings = bookings.map((booking) => ({
      id: booking.id,
      clientId: booking.clientId,
      photographerId: booking.photographerId,
      bookingDate: booking.bookingDate.toISOString(),
      status: booking.status,
      photographerName: booking.photographer.user.name,
    }))

    return NextResponse.json(formattedBookings)
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch client bookings" },
      { status: 500 }
    )
  }
}