/**
 * Plain TypeScript example: all five packages, synthetic data only.
 * Four packages are [publish-first] (not on npm yet) — see ../README.md.
 */
import { isValidEgyptId, parseEgyptId, maskEgyptId } from "@mohmad-dev/egypt-id-js";
import { parseEgyptianMobile, maskEgyptianMobile } from "@mohmad-dev/eg-phone-js"; // [publish-first]
import { moneyFromAmount, formatMoney, parseMoney } from "@mohmad-dev/arabic-money-js"; // [publish-first]
import { amountToArabicWords } from "@mohmad-dev/arabic-amount-words-js"; // [publish-first]
import { arabicSlug } from "@mohmad-dev/arabic-slug-js"; // [publish-first]

function check(label: string, actual: unknown, expected: unknown): void {
  const a = JSON.stringify(actual);
  const e = JSON.stringify(expected);
  if (a !== e) throw new Error(`${label}: expected ${e}, got ${a}`);
  console.log(`ok ${label} => ${a}`);
}

// 1. Egyptian national ID (synthetic). Structural validation only —
//    a well-formed ID is not proof it was issued.
const id = "29901150101234";
check("isValidEgyptId", isValidEgyptId(id), true);
const info = parseEgyptId(id);
check("birthDate", info.birthDate, "1999-01-15");
check("governorate", `${info.governorateEn} / ${info.governorateAr}`, "Cairo / القاهرة");
check("maskEgyptId (safe for logs/UI)", maskEgyptId(id), "299*********34");

// 2. Egyptian mobile (synthetic). Operator is by original prefix;
//    number portability may apply.
const phone = parseEgyptianMobile("٠١٢١٢٣٤٥٦٧٨"); // Arabic-Indic digits work
if (!phone) throw new Error("phone should parse");
check("phone.e164", phone.e164, "+201212345678");
check("phone.operator", phone.operator.name, "Orange Egypt");
check("maskEgyptianMobile", maskEgyptianMobile(phone.national), "0121****678");
check("invalid prefix rejected", parseEgyptianMobile("01312345678"), null);

// 3. Money: integer minor units, no float arithmetic.
const total = moneyFromAmount("1234.56", "EGP");
check("formatMoney", formatMoney(total), "1,234.56 ج.م.");
check("formatMoney eastern", formatMoney(total, { digits: "eastern" }), "١٬٢٣٤٫٥٦ ج.م.");
check("parseMoney round-trip", parseMoney(formatMoney(total)), total);

// 4. Tafqeet: amount in Arabic words, as printed on invoices/cheques.
check(
  "amountToArabicWords",
  amountToArabicWords("1234.56", "EGP", { only: true }),
  "فقط ألف ومائتان وأربعة وثلاثون جنيه مصري وستة وخمسون قرشًا لا غير",
);

// 5. Arabic slug for URLs.
check("arabicSlug", arabicSlug("القاهرة ٢٠٢٦"), "alqahra-2026");
check("arabicSlug preserve", arabicSlug("مرحبا بالعالم", { preserveArabic: true }), "مرحبا-بالعالم");

console.log("\ntypescript example: all checks passed");
