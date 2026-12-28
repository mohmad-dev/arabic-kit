"use strict";
const { test } = require("node:test");
const assert = require("node:assert/strict");

// Same surface through CommonJS require + the exports "require" condition.
const kit = require("@mohmad-dev/arabic-kit");
const egyptIdSub = require("@mohmad-dev/arabic-kit/egypt-id");
const egPhoneSub = require("@mohmad-dev/arabic-kit/eg-phone");
const arabicMoneySub = require("@mohmad-dev/arabic-kit/arabic-money");
const arabicAmountWordsSub = require("@mohmad-dev/arabic-kit/arabic-amount-words");
const arabicSlugSub = require("@mohmad-dev/arabic-kit/arabic-slug");

test("CJS root namespaces work", () => {
  assert.equal(kit.id.isValidEgyptId("29001011234567"), true);
  assert.equal(kit.phone.toE164("0111 234 5678"), "+201112345678");
  assert.equal(kit.money.formatMoney(123456, { currency: "EGP" }), "1,234.56 ج.م.");
  assert.equal(kit.words.numberToArabicWords(42), "اثنان وأربعون");
  assert.equal(kit.slug.arabicSlug("Hello World"), "hello-world");
});

test("CJS subpaths work", () => {
  assert.equal(egyptIdSub.parseEgyptId("29001011234567").birthDate, "1990-01-01");
  assert.equal(egPhoneSub.isValidEgyptianMobile("01012345678"), true);
  assert.deepEqual(arabicMoneySub.parseMoney("1234.56 EGP"), { minorUnits: 123456, currency: "EGP" });
  assert.equal(
    arabicAmountWordsSub.amountToArabicWords("1234.56", "EGP"),
    "ألف ومائتان وأربعة وثلاثون جنيه مصري وستة وخمسون قرشًا",
  );
  assert.equal(arabicSlugSub.arabicSlug("مرحبا بالعالم"), "mrhba-balaalm");
  assert.equal(typeof arabicSlugSub.default, "function");
});
