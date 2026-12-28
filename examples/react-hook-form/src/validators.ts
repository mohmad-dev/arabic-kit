/**
 * Field validators for React Hook Form's `validate` option.
 * Return `true` when valid, or the error message string when not.
 * Synthetic data only in examples/tests.
 */
import { validateEgyptIdDetailed, maskEgyptId } from "@mohmad-dev/egypt-id-js";
import { validateEgyptianMobile, parseEgyptianMobile, maskEgyptianMobile } from "@mohmad-dev/eg-phone-js"; // [publish-first]

export function validateNationalId(value: string): true | string {
  const result = validateEgyptIdDetailed(value.trim());
  if (result.valid) return true;
  // Surface the package's first structured error, e.g. invalid-length.
  return result.errors[0]?.message ?? "Invalid national ID";
}

export function validateMobile(value: string): true | string {
  const result = validateEgyptianMobile(value.trim());
  return result.valid ? true : (result.message ?? "Invalid Egyptian mobile number");
}

/** What you may safely show/log after a successful submit — never the raw values. */
export function maskedPreview(nationalId: string, mobile: string): { id: string; mobile: string; e164: string | null } {
  return {
    id: maskEgyptId(nationalId.trim()),
    mobile: maskEgyptianMobile(mobile.trim()) ?? "",
    e164: parseEgyptianMobile(mobile.trim())?.e164 ?? null, // store this, not the raw input
  };
}
