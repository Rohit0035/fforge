import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Product from "@/models/Product";

import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

import { uploadImage } from "@/lib/uploadImage";

export const runtime = "nodejs";

// Parse JSON FormData values
const parseJSON = (value, fallback = []) => {
  if (!value) return fallback;

  try {
    return JSON.parse(value);
  } catch {
    return fallback;
  }
};

// Convert FormData into product fields
const getProductData = (formData) => {
  const priceValue = formData.get("price");

  return {
    name: formData.get("name")?.trim(),
    slug: formData.get("slug")?.trim().toLowerCase(),
    sku: formData.get("sku")?.trim(),
    brand: formData.get("brand")?.trim(),
    category: formData.get("category"),

    shortDescription: formData.get("shortDescription") || "",

    reference: formData.get("reference") || "",
    oemReference: formData.get("oemReference") || "",

    price:
      priceValue === "" || priceValue === null
        ? null
        : Number(priceValue),

    condition: formData.get("condition") || "NEW",

    availability: formData.get("availability") || "",
    leadTime: formData.get("leadTime") || "",
    shipping: formData.get("shipping") || "",
    warranty: formData.get("warranty") || "",

    factorySealed: formData.get("factorySealed") === "true",

    sealedDescription: parseJSON(
      formData.get("sealedDescription"),
      []
    ),

    specifications: parseJSON(
      formData.get("specifications"),
      []
    ),

    additionalInformation:
      formData.get("additionalInformation") || "",

    keyFeatures: parseJSON(
      formData.get("keyFeatures"),
      []
    ),

    seo: parseJSON(formData.get("seo"), {}),

    status: formData.get("status") || "Active",
  };
};

// GET: List products
export async function GET() {
  try {
    await connectDB();

    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const products = await Product.find()
      .populate("category", "name slug")
      .sort({ createdAt: -1 });

    return NextResponse.json(
      {
        success: true,
        message: "Products fetched successfully",
        data: products,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("GET Products Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: error.message,
      },
      { status: 500 }
    );
  }
}

// POST: Add product
export async function POST(req) {
  try {
    await connectDB();

    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const formData = await req.formData();

    const productData = getProductData(formData);

    // Validate required fields
    if (
      !productData.name ||
      !productData.slug ||
      !productData.sku ||
      !productData.brand ||
      !productData.category
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Please provide all required product fields",
        },
        { status: 400 }
      );
    }

    if (
      productData.price !== null &&
      (!Number.isFinite(productData.price) || productData.price < 0)
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Please provide a valid price",
        },
        { status: 400 }
      );
    }

    // Get product image files
    const productImageFiles = formData
      .getAll("productImages")
      .filter((file) => file && typeof file !== "string" && file.size > 0);

    // Get thumbnail files
    const thumbnailFiles = formData
      .getAll("thumbnails")
      .filter((file) => file && typeof file !== "string" && file.size > 0);

    if (!productImageFiles.length) {
      return NextResponse.json(
        {
          success: false,
          message: "At least one product image is required",
        },
        { status: 400 }
      );
    }

    // Upload product images
    const productImages = await Promise.all(
      productImageFiles.map((file) =>
        uploadImage(file, "uploads/products")
      )
    );

    // Upload thumbnails
    const thumbnails = await Promise.all(
      thumbnailFiles.map((file) =>
        uploadImage(file, "uploads/products/thumbnails")
      )
    );

    const product = await Product.create({
      ...productData,
      productImages,
      thumbnails,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Product created successfully",
        data: product,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST Product Error:", error);

    if (error.code === 11000) {
      const duplicateField = Object.keys(error.keyPattern || {})[0];

      return NextResponse.json(
        {
          success: false,
          message: `${duplicateField || "Field"} already exists`,
        },
        { status: 409 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        message: error.message || "Something went wrong",
      },
      { status: 500 }
    );
  }
}