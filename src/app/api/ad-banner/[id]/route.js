
import { NextResponse } from "next/server";

import connectDB from "@/lib/mongodb";
import AdBanner from "@/models/AdBanner";

import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

import mongoose from "mongoose";
import { uploadImage } from "@/lib/uploadImage";

export async function GET(req, { params }) {
  try {
    await connectDB();

    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { message: "Invalid banner ID" },
        { status: 400 }
      );
    }

    const banner = await AdBanner.findById(id);

    if (!banner) {
      return NextResponse.json(
        { message: "Ad banner not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        message: "Ad banner fetched successfully",
        banner,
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

export async function PUT(req, { params }) {
  try {
    await connectDB();

    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { message: "Invalid banner ID" },
        { status: 400 }
      );
    }

    const banner = await AdBanner.findById(id);

    if (!banner) {
      return NextResponse.json(
        { message: "Ad banner not found" },
        { status: 404 }
      );
    }

    // Read FormData
    const formData = await req.formData();

    const image = formData.get("image");
    const link = formData.get("link");
    const status = formData.get("status");
    const order = formData.get("order");

    const updateData = {};

    // Upload new image only if provided
    if (
      image &&
      typeof image !== "string" &&
      image.size > 0
    ) {
      const imagePath = await uploadImage(
        image,
        "uploads/ad-banners"
      );

      updateData.image = imagePath;
    }

    if (link !== null) {
      updateData.link = link;
    }

    if (status !== null) {
      updateData.status = status;
    }

    if (order !== null) {
      updateData.order = Number(order);
    }

    if (Object.keys(updateData).length === 0) {
      return NextResponse.json(
        { message: "No fields provided for update" },
        { status: 400 }
      );
    }

    const updatedBanner = await AdBanner.findByIdAndUpdate(
      id,
      { $set: updateData },
      {
        new: true,
        runValidators: true,
      }
    );

    return NextResponse.json(
      {
        success: true,
        message: "Ad banner updated successfully",
        banner: updatedBanner,
      },
      { status: 200 }
    );

  } catch (error) {
    console.error("Ad Banner PUT Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: error.message || "Something went wrong",
      },
      { status: 500 }
    );
  }
}

export async function DELETE(req, { params }) {
  try {
    await connectDB();

    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { message: "Invalid banner ID" },
        { status: 400 }
      );
    }

    const banner = await AdBanner.findById(id);

    if (!banner) {
      return NextResponse.json(
        { message: "Ad banner not found" },
        { status: 404 }
      );
    }

    await banner.delete();

    return NextResponse.json(
      {
        message: "Ad banner deleted successfully",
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
