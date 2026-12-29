import { NextResponse } from "next/server";

import { requireAuth } from "@/server/auth/auth-guard";
import { updateProfileSchema } from "@/server/modules/user/user.schema";
import { updateProfile } from "@/server/modules/user/user.service";
import { AppError } from "@/server/utils/app-error";
import { updateSession } from "@/auth";

export const runtime = "nodejs";

function handleError(error) {
  if (error instanceof AppError) {
    return NextResponse.json(
      {
        success: false,
        message: error.message,
      },
      { status: error.statusCode },
    );
  }

  console.error("Profile API error:", error.name);

  return NextResponse.json(
    {
      success: false,
      message: "Internal server error",
    },
    { status: 500 },
  );
}

// GET Profile
export async function GET() {
  try {
    const user = await requireAuth();

    return NextResponse.json(
      {
        success: true,
        data: user,
      },
      {
        status: 200,
        headers: {
          "Cache-Control": "no-store",
        },
      },
    );
  } catch (error) {
    return handleError(error);
  }
}

// Update Profile
export async function PATCH(request) {
  try {
    const user = await requireAuth();

    let body;

    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid JSON request body",
        },
        { status: 400 },
      );
    }

    const result = updateProfileSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Validation failed",
          errors: result.error.issues.map((issue) => ({
            field: issue.path.join("."),
            message: issue.message,
          })),
        },
        { status: 400 },
      );
    }

    const updatedUser = await updateProfile(user.id, result.data);

    if (result.data.name !== undefined) {
      try {
        await updateSession({});
      } catch {
        console.error("Session synchronization failed");
      }
    }

    return NextResponse.json({
      success: true,
      message: "Profile updated successfully",
      data: updatedUser,
    });

    return NextResponse.json({
      success: true,
      message: "Profile updated successfully",
      data: updatedUser,
    });
  } catch (error) {
    return handleError(error);
  }
}
