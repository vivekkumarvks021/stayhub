import bcrypt from "bcryptjs";

import {
  createUser,
  findUserForLogin,
  updateLastLogin,
} from "./auth.repository";

import { AppError } from "@/server/utils/app-error";
import { ACCOUNT_STATUS } from "@/constants/user.constants";

export async function registerUser({ name, email, password }) {
  const passwordHash = await bcrypt.hash(password, 12);

  try {
    const user = await createUser({
      name,
      email,
      passwordHash,
    });

    return {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      platformRole: user.platformRole,
      status: user.status,
    };
  } catch (error) {
    if (error.code === 11000) {
      throw new AppError("Email is already registered", 409);
    }

    throw error;
  }
}

export async function authenticateUser({ email, password }) {
  const user = await findUserForLogin(email);

  if (!user || !user.passwordHash) {
    return null;
  }

  const isPasswordValid = await bcrypt.compare(password, user.passwordHash);

  if (!isPasswordValid) {
    return null;
  }

  if (user.status !== ACCOUNT_STATUS.ACTIVE) {
    return null;
  }

  await updateLastLogin(user._id);

  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    image: user.image,
    platformRole: user.platformRole,
  };
}
