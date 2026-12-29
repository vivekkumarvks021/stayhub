import { connectDB } from "@/server/db/mongodb";
import User from "@/server/modules/user/user.model";

export async function findUserByEmail(email) {
  await connectDB();

  return User.findOne({ email }).lean();
}

export async function createUser({ name, email, passwordHash }) {
  await connectDB();
  await User.init();

  return User.create({
    name,
    email,
    passwordHash,
  });
}
