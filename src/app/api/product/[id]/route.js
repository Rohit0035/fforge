import { NextResponse } from "next/server";
import mongoose from "mongoose";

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

// GET: Get single product
export async function GET(req, { params }) {
  try {
    await connectDB();

    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid product ID" },
        { status: 400 }
      );
    }

    const product = await Product.findById(id).populate(
      "category",
      "name slug"
    );

    if (!product) {
      return NextResponse.json(
        { success: false, message: "Product not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Product fetched successfully",
        data: product,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("GET Product Error:", error);

    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}

// PUT: Update product using FormData
export async function PUT(req, { params }) {
  try {
    await connectDB();

    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid product ID" },
        { status: 400 }
      );
    }

    const existingProduct = await Product.findById(id);

    if (!existingProduct) {
      return NextResponse.json(
        { success: false, message: "Product not found" },
        { status: 404 }
      );
    }

    const formData = await req.formData();

    const productData = getProductData(formData);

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

    // Existing images retained by frontend
    const existingProductImages = parseJSON(
      formData.get("existingProductImages"),
      []
    );

    const existingThumbnails = parseJSON(
      formData.get("existingThumbnails"),
      []
    );

    // Only retain images that belong to this product
    const retainedProductImages = existingProductImages.filter(
      (url) =>
        typeof url === "string" &&
        existingProduct.productImages.includes(url)
    );

    const retainedThumbnails = existingThumbnails.filter(
      (url) =>
        typeof url === "string" &&
        existingProduct.thumbnails.includes(url)
    );

    // New product image files
    const productImageFiles = formData
      .getAll("productImages")
      .filter((file) => file && typeof file !== "string" && file.size > 0);

    // New thumbnail files
    const thumbnailFiles = formData
      .getAll("thumbnails")
      .filter((file) => file && typeof file !== "string" && file.size > 0);

    // Upload new images
    const newProductImages = await Promise.all(
      productImageFiles.map((file) =>
        uploadImage(file, "uploads/products")
      )
    );

    const newThumbnails = await Promise.all(
      thumbnailFiles.map((file) =>
        uploadImage(file, "uploads/products/thumbnails")
      )
    );

    const productImages = [
      ...retainedProductImages,
      ...newProductImages,
    ];

    const thumbnails = [
      ...retainedThumbnails,
      ...newThumbnails,
    ];

    if (!productImages.length) {
      return NextResponse.json(
        {
          success: false,
          message: "At least one product image is required",
        },
        { status: 400 }
      );
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      id,
      {
        ...productData,
        productImages,
        thumbnails,
      },
      {
        new: true,
        runValidators: true,
      }
    ).populate("category", "name slug");

    return NextResponse.json(
      {
        success: true,
        message: "Product updated successfully",
        data: updatedProduct,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("PUT Product Error:", error);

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

// DELETE: Soft delete product
export async function DELETE(req, { params }) {
  try {
    await connectDB();

    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid product ID" },
        { status: 400 }
      );
    }

    const product = await Product.findById(id);

    if (!product) {
      return NextResponse.json(
        { success: false, message: "Product not found" },
        { status: 404 }
      );
    }

    await product.delete();

    return NextResponse.json(
      {
        success: true,
        message: "Product deleted successfully",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("DELETE Product Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: error.message || "Something went wrong",
      },
      { status: 500 }
    );
  }
}