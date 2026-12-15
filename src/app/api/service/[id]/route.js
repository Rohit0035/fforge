
import { NextResponse } from "next/server";

import connectDB from "@/lib/mongodb";
import Service from "@/models/Service";

import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

import mongoose from "mongoose";
import { uploadImage } from "@/lib/uploadImage";

const allowedIcons = ["cloud", "support", "network"];
const allowedStatuses = ["Active", "Inactive"];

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
        { message: "Invalid service ID" },
        { status: 400 }
      );
    }

    const service = await Service.findById(id);

    if (!service) {
      return NextResponse.json(
        { message: "Service not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        message: "Service fetched successfully",
        service,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("GET Service Error:", error);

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
        { message: "Invalid service ID" },
        { status: 400 }
      );
    }

    const service = await Service.findById(id);

    if (!service) {
      return NextResponse.json(
        { message: "Service not found" },
        { status: 404 }
      );
    }

    // Read multipart/form-data
    const formData = await req.formData();

    const updateData = {};

    const allowedFields = [
      "serviceNumber",
      "title",
      "slug",
      "icon",
      "shortDescription",
      "description",
      "status",
    ];

    // Read provided text fields
    for (const field of allowedFields) {
      const value = formData.get(field);

      if (value !== null) {
        updateData[field] = value;
      }
    }

    // Parse features
    const featuresValue = formData.get("features");

    if (featuresValue !== null) {
      try {
        updateData.features = JSON.parse(featuresValue);
      } catch {
        return NextResponse.json(
          { message: "Invalid features format" },
          { status: 400 }
        );
      }
    }

    // Validate required string fields when provided
    const requiredFields = [
      "serviceNumber",
      "title",
      "slug",
      "shortDescription",
      "description",
    ];

    for (const field of requiredFields) {
      if (
        updateData[field] !== undefined &&
        (
          typeof updateData[field] !== "string" ||
          !updateData[field].trim()
        )
      ) {
        return NextResponse.json(
          { message: `${field} cannot be empty` },
          { status: 400 }
        );
      }
    }

    // Normalize strings
    for (const field of [
      "serviceNumber",
      "title",
      "shortDescription",
      "description",
    ]) {
      if (updateData[field] !== undefined) {
        updateData[field] = updateData[field].trim();
      }
    }

    if (updateData.slug !== undefined) {
      updateData.slug = updateData.slug.trim().toLowerCase();
    }

    // Validate icon
    if (
      updateData.icon !== undefined &&
      !allowedIcons.includes(updateData.icon)
    ) {
      return NextResponse.json(
        { message: "Invalid service icon" },
        { status: 400 }
      );
    }

    // Validate status
    if (
      updateData.status !== undefined &&
      !allowedStatuses.includes(updateData.status)
    ) {
      return NextResponse.json(
        { message: "Invalid service status" },
        { status: 400 }
      );
    }

    // Validate features
    if (
      updateData.features !== undefined &&
      (
        !Array.isArray(updateData.features) ||
        !updateData.features.every(
          (item) => typeof item === "string" && item.trim()
        )
      )
    ) {
      return NextResponse.json(
        { message: "Features must be an array of non-empty strings" },
        { status: 400 }
      );
    }

    // Check duplicate slug
    if (updateData.slug !== undefined) {
      const existingSlug = await Service.findOne({
        slug: updateData.slug,
        _id: { $ne: id },
      });

      if (existingSlug) {
        return NextResponse.json(
          { message: "Service slug already exists" },
          { status: 409 }
        );
      }
    }

    // Check duplicate service number
    if (updateData.serviceNumber !== undefined) {
      const existingNumber = await Service.findOne({
        serviceNumber: updateData.serviceNumber,
        _id: { $ne: id },
      });

      if (existingNumber) {
        return NextResponse.json(
          { message: "Service number already exists" },
          { status: 409 }
        );
      }
    }

    // Upload new image only if provided
    const image = formData.get("image");

    if (
      image &&
      typeof image !== "string" &&
      image.size > 0
    ) {
      updateData.image = await uploadImage(
        image,
        "uploads/services"
      );
    }

    // Update service
    Object.assign(service, updateData);

    await service.save();

    return NextResponse.json(
      {
        message: "Service updated successfully",
        service,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("PUT Service Error:", error);

    if (error.code === 11000) {
      return NextResponse.json(
        { message: "Service slug or service number already exists" },
        { status: 409 }
      );
    }

    return NextResponse.json(
      { message: error.message },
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
        { message: "Invalid service ID" },
        { status: 400 }
      );
    }

    const service = await Service.findById(id);

    if (!service) {
      return NextResponse.json(
        { message: "Service not found" },
        { status: 404 }
      );
    }

    // Soft delete
    await service.delete();

    return NextResponse.json(
      {
        message: "Service deleted successfully",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("DELETE Service Error:", error);

    return NextResponse.json(
      { message: error.message },
      { status: 500 }
    );
  }
}
