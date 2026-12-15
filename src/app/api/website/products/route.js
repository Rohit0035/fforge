
import { NextResponse } from "next/server";
import mongoose from "mongoose";

import connectDB from "@/lib/mongodb";
import Product from "@/models/Product";
import Category from "@/models/Category";

const escapeRegex = (value) =>
    value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export async function GET(request) {
    try {
        await connectDB();

        const { searchParams } = new URL(request.url);

        const search = searchParams.get("search")?.trim() || "";
        const category = searchParams.get("category") || "";
        const brands = searchParams.getAll("brand").filter(Boolean);

        const minPrice = searchParams.get("minPrice");
        const maxPrice = searchParams.get("maxPrice");

        const sort = searchParams.get("sort") || "newest";

        const page = Math.max(
            parseInt(searchParams.get("page") || "1", 10),
            1
        );

        const limit = Math.min(
            Math.max(parseInt(searchParams.get("limit") || "12", 10), 1),
            100
        );

        const filter = {
            status: "Active",
        };

        // Category filter
        if (category) {
            if (!mongoose.Types.ObjectId.isValid(category)) {
                return NextResponse.json(
                    { success: false, message: "Invalid category" },
                    { status: 400 }
                );
            }

            filter.category = new mongoose.Types.ObjectId(category);
        }

        // Multiple brand filter
        if (brands.length) {
            filter.brand = {
                $in: brands,
            };
        }

        // Search filter
        if (search) {
            const searchRegex = new RegExp(escapeRegex(search), "i");

            filter.$or = [
                { name: searchRegex },
                { brand: searchRegex },
                { sku: searchRegex },
                { shortDescription: searchRegex },
                { reference: searchRegex },
                { oemReference: searchRegex },
            ];
        }

        // Price filters
        if (minPrice !== null && minPrice !== "") {
            const min = Number(minPrice);

            if (!Number.isFinite(min) || min < 0) {
                return NextResponse.json(
                    { success: false, message: "Invalid minimum price" },
                    { status: 400 }
                );
            }

            filter.price = {
                ...filter.price,
                $gte: min,
            };
        }

        if (maxPrice !== null && maxPrice !== "") {
            const max = Number(maxPrice);

            if (!Number.isFinite(max) || max < 0) {
                return NextResponse.json(
                    { success: false, message: "Invalid maximum price" },
                    { status: 400 }
                );
            }

            filter.price = {
                ...filter.price,
                $lte: max,
            };
        }

        if (
            minPrice !== null &&
            minPrice !== "" &&
            maxPrice !== null &&
            maxPrice !== "" &&
            Number(minPrice) > Number(maxPrice)
        ) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Minimum price cannot exceed maximum price",
                },
                { status: 400 }
            );
        }

        // Sorting
        const sortOptions = {
            featured: { createdAt: -1 },
            newest: { createdAt: -1 },
            "name-az": { name: 1 },
            "price-low-high": { price: 1 },
            "price-high-low": { price: -1 },
        };

        const sortQuery = sortOptions[sort] || sortOptions.newest;

        const skip = (page - 1) * limit;

        const [products, total, brandsList] = await Promise.all([
            Product.find(filter)
                .populate("category", "name slug")
                .sort(sortQuery)
                .skip(skip)
                .limit(limit)
                .lean(),

            Product.countDocuments(filter),

            Product.distinct("brand", {
                status: "Active",
                brand: { $nin: ["", null] },
            }),
        ]);

        return NextResponse.json(
            {
                success: true,
                products,
                count: total,
                currentPage: page,
                totalPages: Math.ceil(total / limit),
                filters: {
                    brands: brandsList.sort((a, b) =>
                        a.localeCompare(b)
                    ),
                },
            },
            { status: 200 }
        );
    } catch (error) {
        console.error("Fetch products error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Failed to fetch products",
            },
            { status: 500 }
        );
    }
}
