
import { NextResponse } from "next/server";

import connectDB from "@/lib/mongodb";
import AdBanner from "@/models/AdBanner";

import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { uploadImage } from "@/lib/uploadImage";

export async function GET(req) {
  try {
    await connectDB();

    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    const banners = await AdBanner.find()
      .sort({ order: 1, createdAt: -1 });

    return NextResponse.json(
      {
        message: "Ad banners fetched successfully",
        banners,
      },
      { status: 200 }
    );

  } catch (error) {
    console.log(error);

    return NextResponse.json(
      { message: error.message },
      { status: 500 }
    );
  }
}

export async function POST(req) {
  try {
    await connectDB();

    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    const formData = await req.formData();

    const image = formData.get("image");
    const link = formData.get("link");
    const status = formData.get("status");
    const order = formData.get("order") || "0";

    if (!image || typeof image === "string" || image.size === 0) {
      return NextResponse.json(
        { message: "Banner image is required" },
        { status: 400 }
      );
    }

    if (!link) {
      return NextResponse.json(
        { message: "Redirect link is required" },
        { status: 400 }
      );
    }

    // Upload image
    const imagePath = await uploadImage(
      image,
      "uploads/ad-banners"
    );

    const banner = await AdBanner.create({
      image: imagePath,
      link,
      status: status || "Active",
      order: Number(order),
    });

    return NextResponse.json(
      {
        success: true,
        message: "Banner created successfully",
        data: banner,
      },
      { status: 201 }
    );

  } catch (error) {
    console.error("Ad Banner POST Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: error.message || "Something went wrong",
      },
      { status: 500 }
    );
  }
}