
import { NextResponse } from "next/server";

import connectDB from "@/lib/mongodb";
import Contact from "@/models/Contact";

import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

import mongoose from "mongoose";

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
        { message: "Invalid contact ID" },
        { status: 400 }
      );
    }

    const contact = await Contact.findById(id);

    if (!contact) {
      return NextResponse.json(
        { message: "Contact enquiry not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        message: "Contact enquiry fetched successfully",
        contact,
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
        { message: "Invalid contact ID" },
        { status: 400 }
      );
    }

    const body = await req.json();

    const {
      name,
      email,
      phone,
      company,
      subject,
      message,
    } = body;

    const updateData = {};

    if (name !== undefined) updateData.name = name;
    if (email !== undefined) {
      updateData.email = email.trim().toLowerCase();
    }
    if (phone !== undefined) updateData.phone = phone;
    if (company !== undefined) updateData.company = company;
    if (subject !== undefined) updateData.subject = subject;
    if (message !== undefined) updateData.message = message;

    if (Object.keys(updateData).length === 0) {
      return NextResponse.json(
        { message: "No fields provided for update" },
        { status: 400 }
      );
    }

    if (updateData.email !== undefined) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailRegex.test(updateData.email)) {
        return NextResponse.json(
          { message: "Please provide a valid email address" },
          { status: 400 }
        );
      }
    }

    const contact = await Contact.findByIdAndUpdate(
      id,
      { $set: updateData },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!contact) {
      return NextResponse.json(
        { message: "Contact enquiry not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        message: "Contact enquiry updated successfully",
        contact,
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
        { message: "Invalid contact ID" },
        { status: 400 }
      );
    }

    const contact = await Contact.findById(id);

    if (!contact) {
      return NextResponse.json(
        { message: "Contact enquiry not found" },
        { status: 404 }
      );
    }

    // Soft delete
    await contact.delete();

    return NextResponse.json(
      {
        message: "Contact enquiry deleted successfully",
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
