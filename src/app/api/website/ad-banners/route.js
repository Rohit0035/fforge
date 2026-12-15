import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import AdBanner from "@/models/AdBanner";

export async function GET() {
    try {
        await connectDB();

        const banners = await AdBanner.find({
            status: "Active",
        })
            .select("image link order")
            .sort({ order: 1, createdAt: -1 })
            .lean();

        return NextResponse.json(
            {
                success: true,
                count: banners.length,
                banners,
            },
            { status: 200 }
        );
    } catch (error) {
        console.error("Fetch ad banners error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Failed to fetch ad banners",
            },
            { status: 500 }
        );
    }
}
