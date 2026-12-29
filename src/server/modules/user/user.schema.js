import { z } from "zod";

export const updateProfileSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Name must contain at least 2 characters")
      .max(100)
      .optional(),

    phone: z
      .string()
      .trim()
      .max(25)
      .refine((value) => {
        if (value === "") return true;

        const digits = value.replace(/\D/g, "");

        return (
          /^\+?[0-9 ()-]+$/.test(value) &&
          digits.length >= 7 &&
          digits.length <= 15
        );
      }, "Invalid mobile number")
      .optional(),
  })
  .strict()
  .refine(
    (data) => data.name !== undefined || data.phone !== undefined,
    "At least one field is required",
  );
