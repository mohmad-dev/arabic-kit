# @mohmad-dev/arabic-kit

One install for the Arabic/Egyptian developer toolkit: Egyptian national ID
parsing, Egyptian mobile numbers, Arabic money formatting, tafqeet (amounts
written out in Arabic words for invoices/cheques), and Arabic URL slugs.

This is an **umbrella package**: it contains no logic of its own, only
re-exports of five standalone, zero-dependency TypeScript packages. Anything
you import from here is the exact same function you'd get from the standalone
package. Prefer a single-purpose install? Use the standalone packages
directly (table below) — the API is identical.

- ESM + CommonJS, full TypeScript types, `sideEffects: false` (tree-shakeable)
- Node ≥ 18, works in browsers/bundlers (Next.js, Vite, webpack, …)
- TypeScript: use `moduleResolution: "bundler"` or `"nodenext"` so the
  subpath types resolve through the `exports` map (legacy `"node"`/node10
  resolution cannot see subpaths)

## Install

```bash
npm install @mohmad-dev/arabic-kit
```

## Quickstart (5 minutes)

### Option A — subpath imports (recommended, smallest bundle)

```ts
import { parseEgyptId, isValidEgyptId } from "@mohmad-dev/arabic-kit/egypt-id";
import { toE164, getOperator } from "@mohmad-dev/arabic-kit/eg-phone";
import { formatMoney, parseMoney } from "@mohmad-dev/arabic-kit/arabic-money";
import { amountToArabicWords } from "@mohmad-dev/arabic-kit/arabic-amount-words";
import { arabicSlug } from "@mohmad-dev/arabic-kit/arabic-slug";

isValidEgyptId("29001011234567");            // true
parseEgyptId("29001011234567").birthDate;    // "1990-01-01"

toE164("0111 234 5678");                     // "+201112345678"
getOperator("01012345678")?.code;            // "vodafone"

formatMoney(123456, { currency: "EGP" });    // "1,234.56 ج.م." (minor units in)
parseMoney("1234.56 EGP");                   // { minorUnits: 123456, currency: "EGP" }

amountToArabicWords("1234.56", "EGP");
// "ألف ومائتان وأربعة وثلاثون جنيه مصري وستة وخمسون قرشًا"

arabicSlug("مرحبا بالعالم");                 // "mrhba-balaalm"
```

### Option B — root namespaces

```ts
import { id, phone, money, words, slug } from "@mohmad-dev/arabic-kit";
// long names work too: egyptId, egPhone, arabicMoney, arabicAmountWords, arabicSlug

phone.toE164("0111 234 5678");               // "+201112345678"
words.amountToArabicWords("1234.56", "EGP");
id.parseEgyptId("29001011234567").governorateEn; // "Dakahlia"
```

Namespaces exist because some helper names collide across packages
(e.g. `normalizeDigits` in both phone and money) — subpaths avoid that
entirely and tree-shake best.

### CommonJS

```js
const { phone, words } = require("@mohmad-dev/arabic-kit");
const { toE164 } = require("@mohmad-dev/arabic-kit/eg-phone");
```

## What's inside

| Subpath | Standalone package | What it does |
| --- | --- | --- |
| `@mohmad-dev/arabic-kit/egypt-id` | [`@mohmad-dev/egypt-id-js`](https://www.npmjs.com/package/@mohmad-dev/egypt-id-js) | Parse/validate 14-digit Egyptian national IDs: birth date, governorate, gender, age |
| `@mohmad-dev/arabic-kit/eg-phone` | [`@mohmad-dev/eg-phone-js`](https://www.npmjs.com/package/@mohmad-dev/eg-phone-js) | Clean, validate, format (E.164/national), detect operator, mask Egyptian mobiles (010/011/012/015) |
| `@mohmad-dev/arabic-kit/arabic-money` | [`@mohmad-dev/arabic-money-js`](https://www.npmjs.com/package/@mohmad-dev/arabic-money-js) | Format/parse money for EGP, SAR, AED, USD, QAR, KWD, BHD, OMR with exact integer minor units |
| `@mohmad-dev/arabic-kit/arabic-amount-words` | [`@mohmad-dev/arabic-amount-words-js`](https://www.npmjs.com/package/@mohmad-dev/arabic-amount-words-js) | Tafqeet (تفقيط): amounts in Arabic words for invoices/cheques (EGP, SAR, AED, USD) |
| `@mohmad-dev/arabic-kit/arabic-slug` | [`@mohmad-dev/arabic-slug-js`](https://www.npmjs.com/package/@mohmad-dev/arabic-slug-js) | Arabic/mixed text → URL-safe slugs with transliteration and diacritic removal |

Full API docs live in each standalone package's README; every export is
re-exported unchanged, including types.

## Versioning

The umbrella version tracks its dependency set: a standalone package update
bumps the dependency range and a patch/minor of this package. There is no
separate API to learn or break here.

## License

MIT © Mohamed Ahmed Marai Omar

## Related packages

- [`@mohmad-dev/arabic-helpers-js`](https://www.npmjs.com/package/@mohmad-dev/arabic-helpers-js) — Arabic dates, digits, text and phone helpers
