'use server';

import { z } from 'zod';
import {
  registerSchema,
  type RegisterFormInput,
} from '../schemas/register.schema';

export type RegisterActionResult =
  | { ok: true }
  | {
      ok: false;
      fieldErrors: Partial<Record<keyof RegisterFormInput, string>>;
    };

// A Server Action is a public endpoint: anyone can call it without the form,
// so the input is untrusted and validated again here.
export async function registerAction(
  input: unknown,
): Promise<RegisterActionResult> {
  const parsed = registerSchema.safeParse(input);

  if (!parsed.success) {
    const { fieldErrors } = z.flattenError(parsed.error);

    return {
      ok: false,
      fieldErrors: {
        email: fieldErrors.email?.[0],
        password: fieldErrors.password?.[0],
        confirmPassword: fieldErrors.confirmPassword?.[0],
      },
    };
  }

  // Calling the API comes in the next step.
  return { ok: true };
}
