
import { NextResponse } from "next/server";

import connectDB from "@/lib/mongodb";
import Enquiry from "@/models/Enquiry";

export async function POST(request) {
    try {
        const body = await request.json();

        await connectDB();

        const enquiry = await Enquiry.create(body);

        return NextResponse.json(
            {
                success: true,
                message: "Your enquiry has been submitted successfully",
                enquiry: {
                    _id: enquiry._id,
                    name: enquiry.name,
                    email: enquiry.email,
                    status: enquiry.status,
                    createdAt: enquiry.createdAt,
                },
            },
            { status: 201 }
        );

    } catch (error) {
        console.error("Create enquiry error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Failed to submit your enquiry. Please try again.",
            },
            { status: 500 }
        );
    }
}
