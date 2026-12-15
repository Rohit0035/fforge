import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Category from "@/models/Category";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import mongoose from "mongoose";
import { uploadImage } from "@/lib/uploadImage";

export async function GET(req) {
    try {
        await connectDB();
        const session = await getServerSession(authOptions);

        if (!session) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }

        const { searchParams } = new URL(req.url);
        const status = searchParams.get("status");
        const parentId = searchParams.get("parentId");
        const search = searchParams.get("search");

        const filter = {};

        if (status) filter.status = status;

        if (parentId === "null") {
            filter.parentId = null;
        } else if (parentId) {
            if (!mongoose.Types.ObjectId.isValid(parentId)) {
                return NextResponse.json({ message: "Invalid parent ID" }, { status: 400 });
            }
            filter.parentId = parentId;
        }

        if (search) {
            filter.name = { $regex: search, $options: "i" };
        }

        const categories = await Category.find(filter)
            .populate("parentId", "name slug")
            .sort({ sortOrder: 1, createdAt: -1 });

        return NextResponse.json(
            { message: "Categories fetched successfully", categories },
            { status: 200 }
        );
    } catch (error) {
        console.error("GET Category Error:", error);
        return NextResponse.json({ message: error.message }, { status: 500 });
    }
}

export async function POST(req) {
    try {
        await connectDB();
        const session = await getServerSession(authOptions);

        if (!session) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }

        const formData = await req.formData();
        
        const name = formData.get("name");
        const slug = formData.get("slug");
        const parentId = formData.get("parentId");
        const status = formData.get("status") || "Active";
        const sortOrder = formData.get("sortOrder") || 1;
        const image = formData.get("image");

        if (!name || !slug || !image) {
            return NextResponse.json(
                { message: "Name, slug, and image are required" },
                { status: 400 }
            );
        }

        // Validate parent category
        if (parentId && parentId !== "null" && parentId !== "") {
            if (!mongoose.Types.ObjectId.isValid(parentId)) {
                return NextResponse.json({ message: "Invalid parent category ID" }, { status: 400 });
            }

            const parentCategory = await Category.findById(parentId);
            if (!parentCategory) {
                return NextResponse.json({ message: "Parent category not found" }, { status: 404 });
            }
            // Prevent nested subcategories
            if (parentCategory.parentId) {
                return NextResponse.json(
                    { message: "Subcategories cannot have child categories" },
                    { status: 400 }
                );
            }
        }

        // Check duplicate slug
        const existingCategory = await Category.findOne({ slug: slug.trim().toLowerCase() });
        if (existingCategory) {
            return NextResponse.json({ message: "Slug already exists" }, { status: 409 });
        }

        // Upload image
        let imagePath = "";
        if (image && typeof image !== "string" && image.size > 0) {
            imagePath = await uploadImage(image, "uploads/categories");
        }

        const category = await Category.create({
            name,
            slug,
            image: imagePath,
            parentId: (parentId && parentId !== "null" && parentId !== "") ? parentId : null,
            status,
            sortOrder: Number(sortOrder),
        });

        return NextResponse.json(
            { message: "Category created successfully", category },
            { status: 201 }
        );
    } catch (error) {
        console.error("POST Category Error:", error);
        if (error.code === 11000) {
            return NextResponse.json({ message: "Slug already exists" }, { status: 409 });
        }
        return NextResponse.json({ message: error.message }, { status: 500 });
    }
}