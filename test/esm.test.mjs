import { test } from "node:test";
import assert from "node:assert/strict";

// Root entry (namespaces) + every subpath, resolved through the real
// exports map via package self-referencing.
import * as kit from "@mohmad-dev/arabic-kit";
import * as egyptIdSub from "@mohmad-dev/arabic-kit/egypt-id";
import * as egPhoneSub from "@mohmad-dev/arabic-kit/eg-phone";
import * as arabicMoneySub from "@mohmad-dev/arabic-kit/arabic-money";
import * as arabicAmountWordsSub from "@mohmad-dev/arabic-kit/arabic-amount-words";
import * as arabicSlugSub from "@mohmad-dev/arabic-kit/arabic-slug";

// The standalone packages themselves, for identity (re-export) checks.
import * as egyptIdPkg from "@mohmad-dev/egypt-id-js";
import * as egPhonePkg from "@mohmad-dev/eg-phone-js";
import * as arabicMoneyPkg from "@mohmad-dev/arabic-money-js";
import * as arabicAmountWordsPkg from "@mohmad-dev/arabic-amount-words-js";
import * as arabicSlugPkg from "@mohmad-dev/arabic-slug-js";

test("root exposes all five namespaces plus short aliases", () => {
  for (const ns of ["egyptId", "egPhone", "arabicMoney", "arabicAmountWords", "arabicSlug", "id", "phone", "money", "words", "slug"]) {
    assert.equal(typeof kit[ns], "object", `kit.${ns}`);
  }
  assert.equal(kit.id, kit.egyptId);
  assert.equal(kit.phone, kit.egPhone);
  assert.equal(kit.money, kit.arabicMoney);
  assert.equal(kit.words, kit.arabicAmountWords);
  assert.equal(kit.slug, kit.arabicSlug);
});

test("egypt-id subpath works and is a pure re-export", () => {
  assert.equal(egyptIdSub.isValidEgyptId("29001011234567"), true);
  assert.equal(egyptIdSub.parseEgyptId("29001011234567").birthDate, "1990-01-01");
  assert.equal(egyptIdSub.parseEgyptId, egyptIdPkg.parseEgyptId);
  assert.equal(kit.egyptId.parseEgyptId, egyptIdPkg.parseEgyptId);
});

test("eg-phone subpath works and is a pure re-export", () => {
  assert.equal(egPhoneSub.toE164("0111 234 5678"), "+201112345678");
  assert.equal(egPhoneSub.isValidEgyptianMobile("01012345678"), true);
  assert.equal(egPhoneSub.getOperator("01012345678").code, "vodafone");
  assert.equal(egPhoneSub.toE164, egPhonePkg.toE164);
});

test("arabic-money subpath works and is a pure re-export", () => {
  assert.equal(arabicMoneySub.formatMoney(123456, { currency: "EGP" }), "1,234.56 ج.م.");
  assert.deepEqual(arabicMoneySub.parseMoney("1234.56 EGP"), { minorUnits: 123456, currency: "EGP" });
  assert.equal(arabicMoneySub.formatMoney, arabicMoneyPkg.formatMoney);
});

test("arabic-amount-words subpath works and is a pure re-export", () => {
  assert.equal(
    arabicAmountWordsSub.amountToArabicWords("1234.56", "EGP"),
    "ألف ومائتان وأربعة وثلاثون جنيه مصري وستة وخمسون قرشًا",
  );
  assert.equal(arabicAmountWordsSub.numberToArabicWords(42), "اثنان وأربعون");
  assert.equal(arabicAmountWordsSub.amountToArabicWords, arabicAmountWordsPkg.amountToArabicWords);
});

test("arabic-slug subpath works, keeps default export, pure re-export", () => {
  assert.equal(arabicSlugSub.arabicSlug("مرحبا بالعالم"), "mrhba-balaalm");
  assert.equal(arabicSlugSub.arabicSlug("Hello World"), "hello-world");
  assert.equal(typeof arabicSlugSub.default, "function");
  assert.equal(arabicSlugSub.arabicSlug, arabicSlugPkg.arabicSlug);
  assert.equal(arabicSlugSub.default, arabicSlugPkg.default);
});

test("colliding names stay separate per namespace", () => {
  // normalizeDigits exists in both eg-phone-js and arabic-money-js.
  assert.equal(typeof kit.phone.normalizeDigits, "function");
  assert.equal(typeof kit.money.normalizeDigits, "function");
  assert.notEqual(kit.phone.normalizeDigits, kit.money.normalizeDigits);
});
