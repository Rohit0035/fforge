
import { NextResponse } from "next/server";
import mongoose from "mongoose";
import connectDB from "@/lib/mongodb";
import Enquiry from "@/models/Enquiry";

const VALID_STATUSES = ["new", "read", "done"];

export async function PATCH(request, { params }) {
  try {
    await connectDB();

    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid enquiry ID" },
        { status: 400 }
      );
    }

    const body = await request.json();
    const { status } = body;

    if (!VALID_STATUSES.includes(status)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid status. Allowed values: new, read, done",
        },
        { status: 400 }
      );
    }

    const enquiry = await Enquiry.findByIdAndUpdate(
      id,
      { $set: { status } },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!enquiry) {
      return NextResponse.json(
        { success: false, message: "Enquiry not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Enquiry status updated successfully",
        data: enquiry,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Update enquiry status error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to update enquiry status",
      },
      { status: 500 }
    );
  }
}
