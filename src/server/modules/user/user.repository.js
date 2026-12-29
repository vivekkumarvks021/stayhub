import { connectDB } from "@/server/db/mongodb";
import { ACCOUNT_STATUS } from "@/constants/user.constants";

import User from "./user.model";

export async function updateUserProfile(userId, updates) {
  await connectDB();

  return User.findOneAndUpdate(
    {
      _id: userId,
      status: ACCOUNT_STATUS.ACTIVE,
    },
    {
      $set: updates,
    },
    {
      new: true,
      runValidators: true,
    },
  )
    .select("name email phone image platformRole status")
    .lean();
}
