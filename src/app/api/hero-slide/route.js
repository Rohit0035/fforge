
import { NextResponse } from "next/server";

import connectDB from "@/lib/mongodb";
import HeroSlide from "@/models/HeroSlide";

import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

import { uploadImage } from "@/lib/uploadImage";

// ------------------------------------
// GET ALL HERO SLIDES
// ------------------------------------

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

        const isActive = searchParams.get("isActive");
        const filter = {};

        if (isActive !== null) {
            if (!["true", "false"].includes(isActive)) {
                return NextResponse.json(
                    { message: "Invalid isActive value" },
                    { status: 400 }
                );
            }

            filter.isActive = isActive === "true";
        }

        const heroSlides = await HeroSlide.find(filter)
            .sort({ order: 1, createdAt: -1 });

        return NextResponse.json(
            {
                success: true,
                message: "Hero slides fetched successfully",
                total: heroSlides.length,
                data: heroSlides,
            },
            { status: 200 }
        );

    } catch (error) {
        console.error("Hero Slides GET Error:", error);

        return NextResponse.json(
            {
                success: false,
                message: error.message || "Failed to fetch hero slides",
            },
            { status: 500 }
        );
    }
}

// ------------------------------------
// CREATE HERO SLIDE
// ------------------------------------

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

        let label;
        let headline;
        let subtext;
        let image;
        let order;
        let isActive;

        const contentType = req.headers.get("content-type") || "";

        if (contentType.includes("multipart/form-data")) {
            const formData = await req.formData();

            label = formData.get("label");
            headline = formData.get("headline");
            subtext = formData.get("subtext");
            image = formData.get("image");
            order = formData.get("order");
            isActive = formData.get("isActive");
        } else {
            const body = await req.json();

            label = body.label;
            headline = body.headline;
            subtext = body.subtext;
            image = body.image;
            order = body.order;
            isActive = body.isActive;
        }

        if (
            !label?.toString().trim() ||
            !headline?.toString().trim() ||
            !subtext?.toString().trim()
        ) {
            return NextResponse.json(
                {
                    message: "Label, headline and subtext are required",
                },
                { status: 400 }
            );
        }

        let imagePath = "";

        // Upload image when a file is provided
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

            imagePath = await uploadImage(
                image,
                "uploads/hero-slides"
            );
        } else if (typeof image === "string") {
            // Supports an existing image URL/path when using JSON
            imagePath = image;
        }

        if (!imagePath) {
            return NextResponse.json(
                { message: "Hero slide image is required" },
                { status: 400 }
            );
        }

        const heroSlide = await HeroSlide.create({
            label: label.toString().trim(),
            headline: headline.toString().trim(),
            subtext: subtext.toString().trim(),
            image: imagePath,
            ...(order !== null && order !== undefined && order !== ""
                ? { order: Number(order) }
                : {}),
            ...(isActive !== null && isActive !== undefined && isActive !== ""
                ? { isActive: isActive === true || isActive === "true" }
                : {}),
        });

        return NextResponse.json(
            {
                success: true,
                message: "Hero slide created successfully",
                heroSlide,
            },
            { status: 201 }
        );

    } catch (error) {
        console.error("Hero Slides POST Error:", error);

        return NextResponse.json(
            {
                success: false,
                message: error.message || "Failed to create hero slide",
            },
            { status: 500 }
        );
    }
}
