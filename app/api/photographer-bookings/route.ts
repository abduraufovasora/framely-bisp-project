import { NextResponse } from "next/server"
import prisma from "@/lib/prisma"

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url)
    const photographerUserId = searchParams.get("photographerUserId")

    if (!photographerUserId) {
      return NextResponse.json(
        { error: "photographerUserId is required" },
        { status: 400 }
      )
    }

    const photographerProfile = await prisma.photographer.findUnique({
      where: {
        userId: Number(photographerUserId),
      },
    })

    if (!photographerProfile) {
      return NextResponse.json([])
    }

    const bookings = await prisma.booking.findMany({
      where: {
        photographerId: photographerProfile.id,
      },
      include: {
        client: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    })

    const mappedBookings = bookings.map((b) => ({
      id: String(b.id),
      photographerId: String(b.photographerId),
      clientId: String(b.clientId),
      clientName: b.client.name,
      clientEmail: b.client.email,
      photographerName: "You",
      photographerAvatar: "/placeholder.svg",
      serviceType: "Photography Session",
      date: new Date(b.bookingDate).toISOString().split("T")[0],
      time: new Date(b.bookingDate).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      location: "Tashkent",
      status: b.status,
      price: 0,
      notes: "",
    }))

    return NextResponse.json(mappedBookings)
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch photographer bookings" },
      { status: 500 }
    )
  }
}