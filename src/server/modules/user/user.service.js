import { AppError } from "@/server/utils/app-error";
import { updateUserProfile } from "./user.repository";

export async function updateProfile(userId, data) {
  const updates = {};

  if (data.name !== undefined) {
    updates.name = data.name;
  }

  if (data.phone !== undefined) {
    updates.phone = data.phone || null;
  }

  const user = await updateUserProfile(userId, updates);

  if (!user) {
    throw new AppError("Unable to update account", 403);
  }

  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    phone: user.phone ?? null,
    image: user.image,
    platformRole: user.platformRole,
    status: user.status,
  };
}
