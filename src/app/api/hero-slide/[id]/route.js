
import { NextResponse } from "next/server";

import connectDB from "@/lib/mongodb";
import HeroSlide from "@/models/HeroSlide";

import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

import mongoose from "mongoose";
import { uploadImage } from "@/lib/uploadImage";

// ------------------------------------
// GET SINGLE HERO SLIDE
// ------------------------------------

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
                { message: "Invalid hero slide ID" },
                { status: 400 }
            );
        }

        const heroSlide = await HeroSlide.findById(id);

        if (!heroSlide) {
            return NextResponse.json(
                { message: "Hero slide not found" },
                { status: 404 }
            );
        }

        return NextResponse.json(
            {
                success: true,
                message: "Hero slide fetched successfully",
                heroSlide,
            },
            { status: 200 }
        );

    } catch (error) {
        console.error("Hero Slide GET Error:", error);

        return NextResponse.json(
            {
                success: false,
                message: error.message || "Failed to fetch hero slide",
            },
            { status: 500 }
        );
    }
}

// ------------------------------------
// UPDATE HERO SLIDE
// ------------------------------------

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
                { message: "Invalid hero slide ID" },
                { status: 400 }
            );
        }

        const heroSlide = await HeroSlide.findById(id);

        if (!heroSlide) {
            return NextResponse.json(
                { message: "Hero slide not found" },
                { status: 404 }
            );
        }

        const contentType = req.headers.get("content-type") || "";

        let body = {};

        if (contentType.includes("multipart/form-data")) {
            const formData = await req.formData();

            body = {
                label: formData.get("label"),
                headline: formData.get("headline"),
                subtext: formData.get("subtext"),
                image: formData.get("image"),
                order: formData.get("order"),
                isActive: formData.get("isActive"),
            };
        } else {
            body = await req.json();
        }

        const updateData = {};

        // Update text fields only when provided
        if (body.label !== null && body.label !== undefined) {
            if (!body.label.toString().trim()) {
                return NextResponse.json(
                    { message: "Label cannot be empty" },
                    { status: 400 }
                );
            }

            updateData.label = body.label.toString().trim();
        }

        if (body.headline !== null && body.headline !== undefined) {
            if (!body.headline.toString().trim()) {
                return NextResponse.json(
                    { message: "Headline cannot be empty" },
                    { status: 400 }
                );
            }

            updateData.headline = body.headline.toString().trim();
        }

        if (body.subtext !== null && body.subtext !== undefined) {
            if (!body.subtext.toString().trim()) {
                return NextResponse.json(
                    { message: "Subtext cannot be empty" },
                    { status: 400 }
                );
            }

            updateData.subtext = body.subtext.toString().trim();
        }

        // Replace image only when a new file is provided
        const image = body.image;

        if (
            image &&
            typeof image !== "string" &&
            image.size > 0
        ) {
            if (!image.type?.startsWith("image/")) {
                return NextResponse.json(
                    { message: "Please upload a valid image" },
                    { status: 400 }
                );
            }

            if (image.size > 5 * 1024 * 1024) {
                return NextResponse.json(
                    { message: "Image size must be less than 5MB" },
                    { status: 400 }
                );
            }

            const imagePath = await uploadImage(
                image,
                "uploads/hero-slides"
            );

            updateData.image = imagePath;
        } else if (typeof image === "string" && image.trim()) {
            updateData.image = image.trim();
        }

        // Update order if supplied
        if (body.order !== null && body.order !== undefined && body.order !== "") {
            const parsedOrder = Number(body.order);

            if (!Number.isFinite(parsedOrder) || parsedOrder < 0) {
                return NextResponse.json(
                    { message: "Invalid slide order" },
                    { status: 400 }
                );
            }

            updateData.order = parsedOrder;
        }

        // Update active status if supplied
        if (body.isActive !== null && body.isActive !== undefined && body.isActive !== "") {
            if (
                ![true, false, "true", "false"].includes(body.isActive)
            ) {
                return NextResponse.json(
                    { message: "Invalid isActive value" },
                    { status: 400 }
                );
            }

            updateData.isActive =
                body.isActive === true || body.isActive === "true";
        }

        if (Object.keys(updateData).length === 0) {
            return NextResponse.json(
                { message: "No fields provided for update" },
                { status: 400 }
            );
        }

        const updatedHeroSlide = await HeroSlide.findByIdAndUpdate(
            id,
            { $set: updateData },
            {
                new: true,
                runValidators: true,
            }
        );

        return NextResponse.json(
            {
                success: true,
                message: "Hero slide updated successfully",
                heroSlide: updatedHeroSlide,
            },
            { status: 200 }
        );

    } catch (error) {
        console.error("Hero Slide PUT Error:", error);

        return NextResponse.json(
            {
                success: false,
                message: error.message || "Failed to update hero slide",
            },
            { status: 500 }
        );
    }
}

// ------------------------------------
// DELETE HERO SLIDE
// ------------------------------------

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
                { message: "Invalid hero slide ID" },
                { status: 400 }
            );
        }

        const heroSlide = await HeroSlide.findById(id);

        if (!heroSlide) {
            return NextResponse.json(
                { message: "Hero slide not found" },
                { status: 404 }
            );
        }

        await HeroSlide.findByIdAndDelete(id);

        return NextResponse.json(
            {
                success: true,
                message: "Hero slide deleted successfully",
            },
            { status: 200 }
        );

    } catch (error) {
        console.error("Hero Slide DELETE Error:", error);

        return NextResponse.json(
            {
                success: false,
                message: error.message || "Failed to delete hero slide",
            },
            { status: 500 }
        );
    }
}
