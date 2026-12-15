
import { NextResponse } from "next/server";

import connectDB from "@/lib/mongodb";
import Enquiry from "@/models/Enquiry";

import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

const validCategories = [
  "Product Inquiry",
  "Sales",
  "Technical Support",
  "Business Partnership",
  "General Inquiry",
  "Warranty",
  "Other",
];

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

    const { searchParams } = new URL(req.url);

    const status = searchParams.get("status");
    const category = searchParams.get("category");
    const search = searchParams.get("search");

    const filter = {};

    if (status) {
      if (!["new", "read", "done"].includes(status)) {
        return NextResponse.json(
          { message: "Invalid enquiry status" },
          { status: 400 }
        );
      }

      filter.status = status;
    }

    if (category) {
      if (!validCategories.includes(category)) {
        return NextResponse.json(
          { message: "Invalid enquiry category" },
          { status: 400 }
        );
      }

      filter.category = category;
    }

    if (search) {
      const safeSearch = search.replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
      );

      filter.$or = [
        { name: { $regex: safeSearch, $options: "i" } },
        { email: { $regex: safeSearch, $options: "i" } },
        { phone: { $regex: safeSearch, $options: "i" } },
        { subject: { $regex: safeSearch, $options: "i" } },
        { message: { $regex: safeSearch, $options: "i" } },
      ];
    }

    const enquiries = await Enquiry.find(filter)
      .sort({ createdAt: -1 });

    return NextResponse.json(
      {
        message: "Enquiries fetched successfully",
        total: enquiries.length,
        enquiries,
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

    const body = await req.json();

    const {
      name,
      email,
      phone,
      subject,
      message,
      category,
    } = body;

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        {
          message: "Name, email, subject and message are required",
        },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.trim())) {
      return NextResponse.json(
        { message: "Please provide a valid email address" },
        { status: 400 }
      );
    }

    if (
      category !== undefined &&
      !validCategories.includes(category)
    ) {
      return NextResponse.json(
        { message: "Invalid enquiry category" },
        { status: 400 }
      );
    }

    const enquiry = await Enquiry.create({
      name,
      email,
      phone,
      subject,
      message,
      category: category || "General Inquiry",
    });

    return NextResponse.json(
      {
        message: "Enquiry submitted successfully",
        enquiry,
      },
      { status: 201 }
    );

  } catch (error) {
    console.log(error);

    return NextResponse.json(
      { message: error.message },
      { status: 500 }
    );
  }
}
