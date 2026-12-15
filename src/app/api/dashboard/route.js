
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";

import connectDB from "@/lib/mongodb";
import { authOptions } from "@/lib/auth";

import Enquiry from "@/models/Enquiry";
import Product from "@/models/Product";
import Review from "@/models/Review";
import Contact from "@/models/Contact";

export async function GET() {
    try {
        await connectDB();

        const session = await getServerSession(authOptions);

        if (!session) {
            return NextResponse.json(
                { message: "Unauthorized" },
                { status: 401 }
            );
        }

        const [
            newEnquiries,
            totalProducts,
            ratingResult,
            uniqueVisitors,
            latestEnquiries,
        ] = await Promise.all([
            Enquiry.countDocuments({ status: "New" }),

            Product.countDocuments(),

            Review.aggregate([
                {
                    $match: {
                        rating: { $type: "number" },
                    },
                },
                {
                    $group: {
                        _id: null,
                        averageRating: { $avg: "$rating" },
                    },
                },
            ]),

            Contact.countDocuments(),

            Enquiry.find()
                .sort({ createdAt: -1 })
                .limit(5)
                .lean(),
        ]);

        const averageRating = ratingResult[0]?.averageRating || 0;

        return NextResponse.json(
            {
                message: "Dashboard data fetched successfully",

                stats: {
                    newEnquiries,
                    totalProducts,
                    averageRating: Number(averageRating.toFixed(1)),
                    uniqueVisitors,
                },

                latestEnquiries,

                // Add more dashboard data here later.
                quickEdit: {},
            },
            { status: 200 }
        );

    } catch (error) {
        console.error("Dashboard API Error:", error);

        return NextResponse.json(
            {
                message: error.message || "Unable to fetch dashboard data",
            },
            { status: 500 }
        );
    }
}
