import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Category from "@/models/Category";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import mongoose from "mongoose";
import { uploadImage } from "@/lib/uploadImage";

export async function GET(req, { params }) {
    try {
        await connectDB();
        const session = await getServerSession(authOptions);

        if (!session) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

        const { id } = await params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return NextResponse.json({ message: "Invalid category ID" }, { status: 400 });
        }

        const category = await Category.findById(id).populate("parentId", "name slug");
        if (!category) return NextResponse.json({ message: "Category not found" }, { status: 404 });

        return NextResponse.json({ message: "Category fetched", category }, { status: 200 });
    } catch (error) {
        console.error("GET Category ID Error:", error);
        return NextResponse.json({ message: error.message }, { status: 500 });
    }
}

export async function PUT(req, { params }) {
    try {
        await connectDB();
        const session = await getServerSession(authOptions);
        if (!session) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

        const { id } = await params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return NextResponse.json({ message: "Invalid category ID" }, { status: 400 });
        }

        const category = await Category.findById(id);
        if (!category) return NextResponse.json({ message: "Category not found" }, { status: 404 });

        const contentType = req.headers.get("content-type") || "";
        const updateData = {};

        // 1. Handle FormData (when an image is updated)
        if (contentType.includes("multipart/form-data")) {
            const formData = await req.formData();
            
            updateData.name = formData.get("name");
            updateData.slug = formData.get("slug");
            updateData.status = formData.get("status");
            updateData.sortOrder = Number(formData.get("sortOrder"));
            
            const parentId = formData.get("parentId");
            updateData.parentId = (parentId && parentId !== "null" && parentId !== "") ? parentId : null;

            const image = formData.get("image");
            if (image && typeof image !== "string" && image.size > 0) {
                updateData.image = await uploadImage(image, "uploads/categories");
            }
        } 
        // 2. Handle standard JSON (when only text is updated)
        else if (contentType.includes("application/json")) {
            const body = await req.json();
            
            if (body.name !== undefined) updateData.name = body.name;
            if (body.slug !== undefined) updateData.slug = body.slug;
            if (body.status !== undefined) updateData.status = body.status;
            if (body.sortOrder !== undefined) updateData.sortOrder = Number(body.sortOrder);
            if (body.parentId !== undefined) {
                updateData.parentId = (body.parentId && body.parentId !== "null" && body.parentId !== "") ? body.parentId : null;
            }
        } else {
            return NextResponse.json({ message: "Unsupported Content-Type" }, { status: 415 });
        }

        // Check if slug is taken by another category
        if (updateData.slug && updateData.slug !== category.slug) {
            const existingSlug = await Category.findOne({ slug: updateData.slug, _id: { $ne: id } });
            if (existingSlug) {
                return NextResponse.json({ message: "Slug already exists" }, { status: 409 });
            }
        }

        const updatedCategory = await Category.findByIdAndUpdate(
            id,
            { $set: updateData },
            { new: true, runValidators: true }
        );

        return NextResponse.json(
            { success: true, message: "Category updated successfully", category: updatedCategory },
            { status: 200 }
        );
    } catch (error) {
        console.error("PUT Category Error:", error);
        return NextResponse.json({ success: false, message: error.message }, { status: 500 });
    }
}

export async function PATCH(req, { params }) {
    try {
        await connectDB();
        const session = await getServerSession(authOptions);
        if (!session) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

        const { id } = await params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return NextResponse.json({ message: "Invalid category ID" }, { status: 400 });
        }

        const body = await req.json();
        if (!body.status) {
            return NextResponse.json({ message: "Status is required" }, { status: 400 });
        }

        const updatedCategory = await Category.findByIdAndUpdate(
            id,
            { $set: { status: body.status } },
            { new: true }
        );

        return NextResponse.json({ message: "Status updated", category: updatedCategory }, { status: 200 });
    } catch (error) {
        console.error("PATCH Category Error:", error);
        return NextResponse.json({ message: error.message }, { status: 500 });
    }
}

export async function DELETE(req, { params }) {
    try {
        await connectDB();
        const session = await getServerSession(authOptions);
        if (!session) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

        const { id } = await params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return NextResponse.json({ message: "Invalid category ID" }, { status: 400 });
        }

        const category = await Category.findById(id);
        if (!category) return NextResponse.json({ message: "Category not found" }, { status: 404 });

        // Extra Backend Protection: Prevent deleting parent categories that have children
        const hasChildren = await Category.exists({ parentId: id });
        if (hasChildren) {
            return NextResponse.json(
                { message: "Cannot delete category because it has subcategories." },
                { status: 400 }
            );
        }

        await category.deleteOne();

        return NextResponse.json({ message: "Category deleted successfully" }, { status: 200 });
    } catch (error) {
        console.error("DELETE Category Error:", error);
        return NextResponse.json({ message: error.message }, { status: 500 });
    }
}