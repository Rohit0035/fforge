
import { NextResponse } from "next/server";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

import connectDB from "@/lib/mongodb";
import User from "@/models/User";

import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

const allowedRoles = ["Super Admin", "Admin", "Manager", "Editor"];

async function isAdmin() {
  const session = await getServerSession(authOptions);
  return session;
}

const safeUserFields =
  "-password -resetPasswordToken -resetPasswordExpire";

// GET single user
export async function GET(req, { params }) {
  try {
    await connectDB();

    if (!(await isAdmin())) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 403 }
      );
    }

    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { message: "Invalid user ID" },
        { status: 400 }
      );
    }

    const user = await User.findById(id)
      .select(safeUserFields)
      .lean();

    if (!user) {
      return NextResponse.json(
        { message: "User not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        message: "User fetched successfully",
        user,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: "Failed to fetch user" },
      { status: 500 }
    );
  }
}

// UPDATE user
export async function PUT(req, { params }) {
  try {
    await connectDB();

    if (!(await isAdmin())) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 403 }
      );
    }

    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { message: "Invalid user ID" },
        { status: 400 }
      );
    }

    const user = await User.findById(id);

    if (!user) {
      return NextResponse.json(
        { message: "User not found" },
        { status: 404 }
      );
    }

    const body = await req.json();

    const { fullName, email, password, role } = body;

    const updateData = {};

    // fullName
    if (fullName !== undefined) {
      if (typeof fullName !== "string" || !fullName.trim()) {
        return NextResponse.json(
          { message: "fullName cannot be empty" },
          { status: 400 }
        );
      }

      updateData.fullName = fullName.trim();
    }

    // Email
    if (email !== undefined) {
      if (typeof email !== "string" || !email.trim()) {
        return NextResponse.json(
          { message: "Email cannot be empty" },
          { status: 400 }
        );
      }

      const normalizedEmail = email.trim().toLowerCase();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailPattern.test(normalizedEmail)) {
        return NextResponse.json(
          { message: "Invalid email address" },
          { status: 400 }
        );
      }

      const existingEmail = await User.findOne({
        email: normalizedEmail,
        _id: { $ne: id },
      });

      if (existingEmail) {
        return NextResponse.json(
          { message: "Email already exists" },
          { status: 409 }
        );
      }

      updateData.email = normalizedEmail;
    }

    // Role
    if (role !== undefined) {
      if (!allowedRoles.includes(role)) {
        return NextResponse.json(
          { message: "Invalid user role" },
          { status: 400 }
        );
      }

      updateData.role = role;
    }

    // Password
    if (password !== undefined) {
      if (
        typeof password !== "string" ||
        password.length < 8
      ) {
        return NextResponse.json(
          {
            message: "Password must be at least 8 characters",
          },
          { status: 400 }
        );
      }

      updateData.password = await bcrypt.hash(password, 12);
    }

    if (Object.keys(updateData).length === 0) {
      return NextResponse.json(
        { message: "No valid fields provided for update" },
        { status: 400 }
      );
    }

    Object.assign(user, updateData);

    await user.save();

    const safeUser = await User.findById(id)
      .select(safeUserFields)
      .lean();

    return NextResponse.json(
      {
        message: "User updated successfully",
        user: safeUser,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error(error);

    if (error.code === 11000) {
      return NextResponse.json(
        { message: "Email already exists" },
        { status: 409 }
      );
    }

    return NextResponse.json(
      { message: "Failed to update user" },
      { status: 500 }
    );
  }
}

// SOFT DELETE user
export async function DELETE(req, { params }) {
  try {
    await connectDB();

    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 403 }
      );
    }

    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { message: "Invalid user ID" },
        { status: 400 }
      );
    }

    // Prevent admin from deleting their own account
    if (session.user?._id === id) {
      return NextResponse.json(
        { message: "You cannot delete your own account" },
        { status: 400 }
      );
    }

    const user = await User.findById(id);

    if (!user) {
      return NextResponse.json(
        { message: "User not found" },
        { status: 404 }
      );
    }

    await user.delete();

    return NextResponse.json(
      { message: "User deleted successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: "Failed to delete user" },
      { status: 500 }
    );
  }
}
