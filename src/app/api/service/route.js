
import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Service from "@/models/Service";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { uploadImage } from "@/lib/uploadImage";

const allowedIcons = ["cloud", "support", "network"];
const allowedStatuses = ["Active", "Inactive"];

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

    const search = searchParams.get("search");
    const status = searchParams.get("status");
    const icon = searchParams.get("icon");

    const page = Math.max(
      1,
      parseInt(searchParams.get("page") || "1", 10)
    );

    const limit = Math.min(
      100,
      Math.max(
        1,
        parseInt(searchParams.get("limit") || "10", 10)
      )
    );

    const filter = {};

    if (status) {
      if (!allowedStatuses.includes(status)) {
        return NextResponse.json(
          { message: "Invalid service status" },
          { status: 400 }
        );
      }

      filter.status = status;
    }

    if (icon) {
      if (!allowedIcons.includes(icon)) {
        return NextResponse.json(
          { message: "Invalid service icon" },
          { status: 400 }
        );
      }

      filter.icon = icon;
    }

    if (search) {
      const safeSearch = search.replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
      );

      filter.$or = [
        { title: { $regex: safeSearch, $options: "i" } },
        { serviceNumber: { $regex: safeSearch, $options: "i" } },
        { slug: { $regex: safeSearch, $options: "i" } },
        { shortDescription: { $regex: safeSearch, $options: "i" } },
        { description: { $regex: safeSearch, $options: "i" } },
      ];
    }

    const skip = (page - 1) * limit;

    const [services, total] = await Promise.all([
      Service.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      Service.countDocuments(filter),
    ]);

    return NextResponse.json(
      {
        message: "Services fetched successfully",
        services,
        pagination: {
          total,
          page,
          limit,
          totalPages: Math.ceil(total / limit),
          hasNextPage: page * limit < total,
          hasPrevPage: page > 1,
        },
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

    // Read multipart/form-data
    const formData = await req.formData();

    const serviceNumber = formData.get("serviceNumber");
    const title = formData.get("title");
    const slug = formData.get("slug");
    const icon = formData.get("icon");
    const shortDescription = formData.get("shortDescription");
    const description = formData.get("description");
    const status = formData.get("status") || "Active";
    const featuresValue = formData.get("features");
    const image = formData.get("image");

    // Parse features JSON string
    let features = [];

    if (featuresValue) {
      try {
        features = JSON.parse(featuresValue);
      } catch {
        return NextResponse.json(
          { message: "Invalid features format" },
          { status: 400 }
        );
      }
    }

    // Validate required fields
    if (
      typeof serviceNumber !== "string" ||
      !serviceNumber.trim() ||
      typeof title !== "string" ||
      !title.trim() ||
      typeof slug !== "string" ||
      !slug.trim() ||
      typeof shortDescription !== "string" ||
      !shortDescription.trim() ||
      typeof description !== "string" ||
      !description.trim()
    ) {
      return NextResponse.json(
        {
          message:
            "Service number, title, slug, short description and description are required",
        },
        { status: 400 }
      );
    }

    // Validate icon
    if (!allowedIcons.includes(icon)) {
      return NextResponse.json(
        { message: "Invalid service icon" },
        { status: 400 }
      );
    }

    // Validate status
    if (!allowedStatuses.includes(status)) {
      return NextResponse.json(
        { message: "Invalid service status" },
        { status: 400 }
      );
    }

    // Validate features
    if (
      !Array.isArray(features) ||
      !features.every(
        (item) => typeof item === "string" && item.trim()
      )
    ) {
      return NextResponse.json(
        { message: "Features must be a non-empty array of strings" },
        { status: 400 }
      );
    }

    const normalizedSlug = slug.trim().toLowerCase();
    const normalizedServiceNumber = serviceNumber.trim();

    // Check duplicate slug
    const existingSlug = await Service.findOne({
      slug: normalizedSlug,
    });

    if (existingSlug) {
      return NextResponse.json(
        { message: "Service slug already exists" },
        { status: 409 }
      );
    }

    // Check duplicate service number
    const existingNumber = await Service.findOne({
      serviceNumber: normalizedServiceNumber,
    });

    if (existingNumber) {
      return NextResponse.json(
        { message: "Service number already exists" },
        { status: 409 }
      );
    }

    // Upload image if provided
    let imagePath = "";

    if (
      image &&
      typeof image !== "string" &&
      image.size > 0
    ) {
      imagePath = await uploadImage(image, "uploads/services");
    }

    // Create service
    const service = await Service.create({
      serviceNumber: normalizedServiceNumber,
      title: title.trim(),
      slug: normalizedSlug,
      icon,
      shortDescription: shortDescription.trim(),
      description: description.trim(),
      features: features.map((item) => item.trim()),
      status,
      image: imagePath,
    });

    return NextResponse.json(
      {
        message: "Service created successfully",
        service,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST Service Error:", error);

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
