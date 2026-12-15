
import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Category from "@/models/Category";

export async function GET() {
  try {
    await connectDB();

    const categories = await Category.find()
      .sort({ sortOrder: 1 })
      .lean();

    return NextResponse.json(
      {
        success: true,
        categories,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Category API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch Category",
      },
      { status: 500 }
    );
  }
}
