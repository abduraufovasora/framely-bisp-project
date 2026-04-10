import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get("userId");

    if (!userId) {
      return NextResponse.json(
        { error: "User ID is required" },
        { status: 400 }
      );
    }

    const photographer = await prisma.photographer.findUnique({
      where: {
        userId: Number(userId),
      },
    });

    return NextResponse.json(photographer);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch photographer profile" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { userId, bio, price } = body;

    if (!userId) {
      return NextResponse.json(
        { error: "User ID is required" },
        { status: 400 }
      );
    }

    const existingProfile = await prisma.photographer.findUnique({
      where: {
        userId: Number(userId),
      },
    });

    if (existingProfile) {
      const updatedProfile = await prisma.photographer.update({
        where: {
          userId: Number(userId),
        },
        data: {
          bio,
          price: Number(price),
        },
      });

      return NextResponse.json(updatedProfile);
    }

    const newProfile = await prisma.photographer.create({
      data: {
        userId: Number(userId),
        bio,
        price: Number(price),
      },
    });

    return NextResponse.json(newProfile);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to save photographer profile" },
      { status: 500 }
    );
  }
}