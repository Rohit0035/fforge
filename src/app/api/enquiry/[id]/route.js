
import { NextResponse } from "next/server";
import mongoose from "mongoose";

import connectDB from "@/lib/mongodb";
import Enquiry from "@/models/Enquiry";

import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

const validStatuses = ["new", "read", "done"];

const allowedFields = [
  "name",
  "email",
  "phone",
  "company",
  "serviceInterested",
  "estimateBudget",
  "projectDetails",
];

async function authenticate() {
  const session = await getServerSession(authOptions);
  return session;
}

// GET: Fetch single enquiry
export async function GET(req, { params }) {
  try {
    await connectDB();

    const session = await authenticate();

    if (!session) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { message: "Invalid enquiry ID" },
        { status: 400 }
      );
    }

    const enquiry = await Enquiry.findById(id);

    if (!enquiry) {
      return NextResponse.json(
        { message: "Enquiry not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Enquiry fetched successfully",
        enquiry,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Fetch enquiry error:", error);

    return NextResponse.json(
      { message: "Failed to fetch enquiry" },
      { status: 500 }
    );
  }
}

// PUT: Update enquiry details or status
export async function PUT(req, { params }) {
  try {
    await connectDB();

    const session = await authenticate();

    if (!session) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { message: "Invalid enquiry ID" },
        { status: 400 }
      );
    }

    const body = await req.json();
    const updateData = {};

    // Only allow fields defined in the Enquiry schema
    for (const field of allowedFields) {
      if (body[field] !== undefined) {
        updateData[field] = body[field];
      }
    }

    // Validate and normalize name
    if (updateData.name !== undefined) {
      if (
        typeof updateData.name !== "string" ||
        !updateData.name.trim()
      ) {
        return NextResponse.json(
          { message: "Name is required" },
          { status: 400 }
        );
      }

      updateData.name = updateData.name.trim();
    }

    // Validate and normalize email
    if (updateData.email !== undefined) {
      if (typeof updateData.email !== "string") {
        return NextResponse.json(
          { message: "Invalid email address" },
          { status: 400 }
        );
      }

      const email = updateData.email.trim().toLowerCase();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailRegex.test(email)) {
        return NextResponse.json(
          { message: "Please provide a valid email address" },
          { status: 400 }
        );
      }

      updateData.email = email;
    }

    // Validate status
    if (body.status !== undefined) {
      if (!validStatuses.includes(body.status)) {
        return NextResponse.json(
          { message: "Invalid enquiry status. Allowed: new, read, done" },
          { status: 400 }
        );
      }

      updateData.status = body.status;
    }

    if (Object.keys(updateData).length === 0) {
      return NextResponse.json(
        { message: "No valid fields provided for update" },
        { status: 400 }
      );
    }

    const enquiry = await Enquiry.findByIdAndUpdate(
      id,
      { $set: updateData },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!enquiry) {
      return NextResponse.json(
        { message: "Enquiry not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Enquiry updated successfully",
        enquiry,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Update enquiry error:", error);

    return NextResponse.json(
      { message: "Failed to update enquiry" },
      { status: 500 }
    );
  }
}

// DELETE: Soft delete enquiry
export async function DELETE(req, { params }) {
  try {
    await connectDB();

    const session = await authenticate();

    if (!session) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { message: "Invalid enquiry ID" },
        { status: 400 }
      );
    }

    const enquiry = await Enquiry.findById(id);

    if (!enquiry) {
      return NextResponse.json(
        { message: "Enquiry not found" },
        { status: 404 }
      );
    }

    await enquiry.delete();

    return NextResponse.json(
      {
        success: true,
        message: "Enquiry deleted successfully",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Delete enquiry error:", error);

    return NextResponse.json(
      { message: "Failed to delete enquiry" },
      { status: 500 }
    );
  }
}
