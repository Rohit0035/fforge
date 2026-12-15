
import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Service from "@/models/Service";

export async function GET() {
    try {
        await connectDB();

        const services = await Service.find({
            status: "Active",
        })
            .select(
                "serviceNumber title slug icon shortDescription description features image"
            )
            .sort({ serviceNumber: 1 })
            .lean();

        return NextResponse.json(
            {
                success: true,
                count: services.length,
                services,
            },
            { status: 200 }
        );
    } catch (error) {
        console.error("Fetch services error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Failed to fetch services",
            },
            { status: 500 }
        );
    }
}
