/**
 * @mohmad-dev/arabic-kit — umbrella re-exports only. No logic lives here;
 * every namespace is the corresponding standalone package, unchanged.
 *
 * Root entry uses namespaces because some names collide across packages
 * (e.g. `normalizeDigits` exists in both eg-phone-js and arabic-money-js).
 * For the smallest bundle, import a subpath instead:
 *   import { toE164 } from "@mohmad-dev/arabic-kit/eg-phone";
 */
export * as egyptId from "@mohmad-dev/egypt-id-js";
export * as egPhone from "@mohmad-dev/eg-phone-js";
export * as arabicMoney from "@mohmad-dev/arabic-money-js";
export * as arabicAmountWords from "@mohmad-dev/arabic-amount-words-js";
export * as arabicSlug from "@mohmad-dev/arabic-slug-js";

// Short aliases for the same namespaces.
export * as id from "@mohmad-dev/egypt-id-js";
export * as phone from "@mohmad-dev/eg-phone-js";
export * as money from "@mohmad-dev/arabic-money-js";
export * as words from "@mohmad-dev/arabic-amount-words-js";
export * as slug from "@mohmad-dev/arabic-slug-js";
