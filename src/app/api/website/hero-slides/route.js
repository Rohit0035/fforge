
import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import HeroSlide from "@/models/HeroSlide";

export async function GET() {
  try {
    await connectDB();

    const slides = await HeroSlide.find({ isActive: true })
      .select("label headline subtext image order")
      .sort({ order: 1 })
      .lean();

    return NextResponse.json(
      {
        success: true,
        slides,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Hero slides API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch hero slides",
      },
      { status: 500 }
    );
  }
}
