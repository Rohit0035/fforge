
import { NextResponse } from "next/server";

import connectDB from "@/lib/mongodb";
import Product from "@/models/Product";

export async function GET(request, { params }) {
    try {
        await connectDB();

        // Next.js 15+: params is a Promise
        const { slug } = await params;

        if (!slug) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Product slug is required",
                },
                { status: 400 }
            );
        }

        const product = await Product.findOne({
            slug: slug.toLowerCase(),
            status: "Active",
        })
            .populate("category", "name slug")
            .lean();

        if (!product) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Product not found",
                },
                { status: 404 }
            );
        }

        return NextResponse.json(
            {
                success: true,
                product,
            },
            { status: 200 }
        );

    } catch (error) {
        console.error("Fetch product details error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Failed to fetch product details",
            },
            { status: 500 }
        );
    }
}
