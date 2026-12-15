
import { NextResponse } from "next/server";

import connectDB from "@/lib/mongodb";
import SiteSetting from "@/models/SiteSetting";

import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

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

    const settings = await SiteSetting.findOne();

    if (!settings) {
      return NextResponse.json(
        {
          message: "Site settings not found",
          settings: null,
        },
        { status: 200 }
      );
    }

    return NextResponse.json(
      {
        message: "Site settings fetched successfully",
        settings,
      },
      { status: 200 }
    );

  } catch (error) {
    console.log(error);

    return NextResponse.json(
      {
        message: error.message,
      },
      { status: 500 }
    );
  }
}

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

    const body = await req.json();

    const {
      companyName,
      tagline,

      phone,
      email,
      addressLine1,
      addressLine2,
      city,
      postcode,
      country,

      linkedin,
      facebook,
      twitter,
      instagram,

      footerDescription,
      copyrightLine,
    } = body;

    const settings = await SiteSetting.findOneAndUpdate(
      {},
      {
        $set: {
          company: {
            companyName,
            tagline,
          },

          contact: {
            phone,
            email,
            addressLine1,
            addressLine2,
            city,
            postcode,
            country,
          },

          socialLinks: {
            linkedin,
            facebook,
            twitter,
            instagram,
          },

          footer: {
            footerDescription,
            copyrightLine,
          },
        },
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      }
    );

    return NextResponse.json(
      {
        message: "Site settings saved successfully",
        settings,
      },
      { status: 200 }
    );

  } catch (error) {
    console.log(error);

    return NextResponse.json(
      {
        message: error.message,
      },
      { status: 500 }
    );
  }
}
