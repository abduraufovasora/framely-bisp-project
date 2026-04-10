import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const photographerId = searchParams.get("photographerId");

    if (!photographerId) {
      return NextResponse.json(
        { error: "photographerId is required" },
        { status: 400 }
      );
    }

    const reviews = await prisma.review.findMany({
      where: {
        photographerId: Number(photographerId),
      },
      include: {
        client: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    const mappedReviews = reviews.map((r) => ({
      id: r.id,
      name: r.client.name,
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(r.client.name)}&background=random`,
      rating: r.rating,
      date: r.createdAt,
      text: r.comment || "",
    }));

    return NextResponse.json(mappedReviews);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch reviews" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { clientId, photographerId, rating, comment } = body;

    if (!clientId || !photographerId || !rating) {
      return NextResponse.json(
        { error: "Missing required review fields" },
        { status: 400 }
      );
    }

    const review = await prisma.review.create({
      data: {
        clientId: Number(clientId),
        photographerId: Number(photographerId),
        rating: Number(rating),
        comment,
      },
    });

    const allReviews = await prisma.review.findMany({
      where: {
        photographerId: Number(photographerId),
      },
    });

    const avgRating =
      allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length;

    await prisma.photographer.update({
      where: {
        id: Number(photographerId),
      },
      data: {
        rating: avgRating,
      },
    });

    return NextResponse.json({
      message: "Review created successfully",
      review,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create review" },
      { status: 500 }
    );
  }
}