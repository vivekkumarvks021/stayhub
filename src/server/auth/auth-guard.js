import "server-only";

import { redirect } from "next/navigation";
import { getSafeRedirect } from "@/lib/auth/redirect";
import { auth } from "@/auth";
import { connectDB } from "@/server/db/mongodb";
import User from "@/server/modules/user/user.model";

import { AppError } from "@/server/utils/app-error";
import { ACCOUNT_STATUS } from "@/constants/user.constants";

export async function requireAuth() {
  const session = await auth();

  if (!session?.user?.id) {
    throw new AppError("Authentication required", 401);
  }

  await connectDB();

  const user = await User.findById(session.user.id)
    .select("name email phone image platformRole status")
    .lean();

  if (!user) {
    throw new AppError("Authentication required", 401);
  }

  if (user.status !== ACCOUNT_STATUS.ACTIVE) {
    throw new AppError("Account is not active", 403);
  }

  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    image: user.image,
    platformRole: user.platformRole,
    status: user.status,
    phone: user.phone ?? null,
  };
}

export async function requirePlatformRole(...allowedRoles) {
  const user = await requireAuth();

  if (!allowedRoles.includes(user.platformRole)) {
    throw new AppError("Access denied", 403);
  }

  return user;
}

export async function requirePageAuth({
  callbackUrl = "/",
  allowedRoles = [],
} = {}) {
  try {
    if (allowedRoles.length > 0) {
      return await requirePlatformRole(...allowedRoles);
    }

    return await requireAuth();
  } catch (error) {
    if (error instanceof AppError) {
      if (error.statusCode === 401) {
        const path = getSafeRedirect(callbackUrl);

        redirect(`/login?callbackUrl=${encodeURIComponent(path)}`);
      }

      if (error.statusCode === 403) {
        redirect("/");
      }
    }

    throw error;
  }
}
