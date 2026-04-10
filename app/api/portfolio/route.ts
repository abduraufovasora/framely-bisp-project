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

    const portfolio = await prisma.portfolio.findMany({
      where: {
        photographerId: Number(photographerId),
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(portfolio);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch portfolio" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { photographerId, imageUrl } = body;

    if (!photographerId || !imageUrl) {
      return NextResponse.json(
        { error: "photographerId and imageUrl are required" },
        { status: 400 }
      );
    }

    const portfolioItem = await prisma.portfolio.create({
      data: {
        photographerId: Number(photographerId),
        imageUrl,
      },
    });

    return NextResponse.json(portfolioItem);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to save portfolio item" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const portfolioId = searchParams.get("portfolioId");

    if (!portfolioId) {
      return NextResponse.json(
        { error: "portfolioId is required" },
        { status: 400 }
      );
    }

    await prisma.portfolio.delete({
      where: {
        id: Number(portfolioId),
      },
    });

    return NextResponse.json({ message: "Portfolio item deleted" });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to delete portfolio item" },
      { status: 500 }
    );
  }
}