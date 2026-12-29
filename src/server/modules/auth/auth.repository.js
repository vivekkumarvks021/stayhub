import { connectDB } from "@/server/db/mongodb";
import User from "@/server/modules/user/user.model";

export async function findUserByEmail(email) {
  await connectDB();

  return User.findOne({ email }).lean();
}

export async function createUser(userData) {
  await connectDB();
  await User.init();

  return User.create(userData);
}

export async function findUserForLogin(email) {
  await connectDB();

  return User.findOne({ email }).select("+passwordHash").lean();
}

export async function updateLastLogin(userId) {
  await connectDB();

  return User.updateOne(
    { _id: userId },
    {
      $set: {
        lastLoginAt: new Date(),
      },
    },
  );
}
