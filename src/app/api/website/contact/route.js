
import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Contact from "@/models/Contact";

export async function POST(req) {
    try {
        await connectDB();

        const body = await req.json();

        const {
            name,
            email,
            phone,
            company,
            subject,
            message,
        } = body;

        // Required field validation
        if (!name || !email || !subject || !message) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Please fill all required fields.",
                },
                { status: 400 }
            );
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Please enter a valid email address.",
                },
                { status: 400 }
            );
        }

        // Save contact
        const contact = await Contact.create({
            name,
            email,
            phone: phone || "",
            company: company || "",
            subject,
            message,
        });

        return NextResponse.json(
            {
                success: true,
                message: "Your message has been submitted successfully!",
                contact,
            },
            { status: 201 }
        );

    } catch (error) {
        console.error("Contact API Error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Something went wrong. Please try again later.",
            },
            { status: 500 }
        );
    }
}
