import { NextResponse } from "next/server"
import prisma from "@/lib/prisma"

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { clientId, photographerId, bookingDate } = body

    if (!clientId || !photographerId || !bookingDate) {
      return NextResponse.json(
        { error: "clientId, photographerId, and bookingDate are required" },
        { status: 400 }
      )
    }

    const booking = await prisma.booking.create({
      data: {
        clientId: Number(clientId),
        photographerId: Number(photographerId),
        bookingDate: new Date(bookingDate),
        status: "pending",
      },
    })

    return NextResponse.json({
      message: "Booking created successfully",
      booking,
    })
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create booking" },
      { status: 500 }
    )
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json()
    const { bookingId, status } = body

    if (!bookingId || !status) {
      return NextResponse.json(
        { error: "bookingId and status are required" },
        { status: 400 }
      )
    }

    const booking = await prisma.booking.update({
      where: {
        id: Number(bookingId),
      },
      data: {
        status,
      },
    })

    return NextResponse.json({
      message: "Booking updated successfully",
      booking,
    })
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to update booking" },
      { status: 500 }
    )
  }
}