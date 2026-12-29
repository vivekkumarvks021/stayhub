"use server";

import { AuthError } from "next-auth";
import { signIn } from "@/auth";
import { loginSchema } from "@/server/modules/auth/auth.schema";
import { getSafeRedirect } from "@/lib/auth/redirect";

export async function loginAction(prevState, formData) {
  const result = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!result.success) {
    return {
      error: result.error.issues[0].message,
    };
  }

  try {
    await signIn("credentials", {
      ...result.data,
      redirectTo: getSafeRedirect(formData.get("callbackUrl")),
    });
  } catch (error) {
    if (error instanceof AuthError) {
      return {
        error:
          error.type === "CredentialsSignin"
            ? "Invalid email or password"
            : "Something went wrong. Please try again.",
      };
    }

    throw error;
  }
}
