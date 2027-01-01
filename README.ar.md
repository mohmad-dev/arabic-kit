# @mohmad-dev/arabic-kit

[English](README.md) | العربية

[![npm version](https://img.shields.io/npm/v/%40mohmad-dev%2Farabic-kit)](https://www.npmjs.com/package/@mohmad-dev/arabic-kit) [![npm downloads](https://img.shields.io/npm/dm/%40mohmad-dev%2Farabic-kit)](https://www.npmjs.com/package/@mohmad-dev/arabic-kit) [![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

تثبيت واحد لمجموعة أدوات المطور العربي/المصري: تحليل الرقم القومي المصري، أرقام الهواتف المحمولة المصرية، تنسيق العملات العربية، التفقيط (كتابة المبالغ بالحروف العربية للفواتير والشيكات)، وإنشاء روابط URL عربية (slugs).

هذه **حزمة شاملة (umbrella package)**: لا تحتوي على منطق برمجي خاص بها، بل تعيد تصدير خمس حزم TypeScript مستقلة وبدون أي اعتماديات (zero-dependency). أي دالة تستوردها من هنا هي نفس الدالة تمامًا التي ستحصل عليها من الحزمة المستقلة. هل تفضّل تثبيت حزمة لغرض واحد فقط؟ استخدم الحزم المستقلة مباشرة (انظر الجدول أدناه) — واجهة البرمجة (API) متطابقة تمامًا.

- تدعم ESM و CommonJS، مع تعريفات TypeScript كاملة، و `sideEffects: false` (قابلة للـ tree-shaking)
- Node ≥ 18، وتعمل في المتصفحات وأدوات الحزم (Next.js، Vite، webpack، …)
- في TypeScript: استخدم `moduleResolution: "bundler"` أو `"nodenext"` حتى تُحل أنواع المسارات الفرعية عبر خريطة `exports` (إعداد `"node"`/node10 القديم لا يرى المسارات الفرعية)

## التثبيت

```bash
npm install @mohmad-dev/arabic-kit
```

## البداية السريعة (5 دقائق)

### الخيار أ — الاستيراد عبر المسارات الفرعية (موصى به، أصغر حجم للحزمة)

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

### الخيار ب — فضاءات الأسماء الجذرية (namespaces)

```ts
import { id, phone, money, words, slug } from "@mohmad-dev/arabic-kit";
// long names work too: egyptId, egPhone, arabicMoney, arabicAmountWords, arabicSlug

phone.toE164("0111 234 5678");               // "+201112345678"
words.amountToArabicWords("1234.56", "EGP");
id.parseEgyptId("29001011234567").governorateEn; // "Dakahlia"
```

توجد فضاءات الأسماء لأن بعض أسماء الدوال المساعدة تتشابه بين الحزم (مثل `normalizeDigits` في كل من حزمتي الهاتف والعملات) — المسارات الفرعية تتجنب ذلك تمامًا وتوفر أفضل دعم لـ tree-shaking.

### CommonJS

```js
const { phone, words } = require("@mohmad-dev/arabic-kit");
const { toE164 } = require("@mohmad-dev/arabic-kit/eg-phone");
```

## المحتويات

| المسار الفرعي | الحزمة المستقلة | الوظيفة |
| --- | --- | --- |
| `@mohmad-dev/arabic-kit/egypt-id` | [`@mohmad-dev/egypt-id-js`](https://www.npmjs.com/package/@mohmad-dev/egypt-id-js) | تحليل والتحقق من الرقم القومي المصري (14 رقمًا): تاريخ الميلاد، المحافظة، النوع، العمر |
| `@mohmad-dev/arabic-kit/eg-phone` | [`@mohmad-dev/eg-phone-js`](https://www.npmjs.com/package/@mohmad-dev/eg-phone-js) | تنظيف والتحقق وتنسيق (E.164/محلي) وكشف الشركة وإخفاء أرقام الموبايل المصرية (010/011/012/015) |
| `@mohmad-dev/arabic-kit/arabic-money` | [`@mohmad-dev/arabic-money-js`](https://www.npmjs.com/package/@mohmad-dev/arabic-money-js) | تنسيق وتحليل المبالغ المالية للعملات EGP و SAR و AED و USD و QAR و KWD و BHD و OMR بوحدات فرعية صحيحة ودقيقة |
| `@mohmad-dev/arabic-kit/arabic-amount-words` | [`@mohmad-dev/arabic-amount-words-js`](https://www.npmjs.com/package/@mohmad-dev/arabic-amount-words-js) | التفقيط: تحويل المبالغ إلى كلمات عربية للفواتير والشيكات (EGP، SAR، AED، USD) |
| `@mohmad-dev/arabic-kit/arabic-slug` | [`@mohmad-dev/arabic-slug-js`](https://www.npmjs.com/package/@mohmad-dev/arabic-slug-js) | تحويل النصوص العربية أو المختلطة إلى روابط URL آمنة مع النقل الصوتي وإزالة التشكيل |

توثيق واجهة البرمجة (API) الكامل متاح في ملف README لكل حزمة مستقلة؛ ويتم إعادة تصدير كل دالة ونوع (type) دون تغيير.

## الإصدارات

يتبع إصدار الحزمة الشاملة مجموعة اعتمادياتها: أي تحديث في إحدى الحزم المستقلة يرفع نطاق الاعتمادية وإصدار patch/minor لهذه الحزمة. لا توجد واجهة برمجية منفصلة لتتعلمها أو تتعطل هنا.

## الترخيص

MIT © Mohamed Ahmed Marai Omar

## مثال تكامل واقعي: إتمام الفاتورة (Next.js / Node)

```ts
import { phone, money, words, slug } from "@mohmad-dev/arabic-kit";

// Validate + normalize a customer mobile before sending an OTP
const mobile = phone.toE164("0101 234 5678"); // "+201012345678"

// Store money as integer minor units, format only for display
const total = money.formatMoney(123456, { currency: "EGP" }); // "1,234.56 ج.م."

// Print the amount in Arabic words on the invoice (tafqeet)
const inWords = words.amountToArabicWords("1234.56", "EGP", { only: true });

// SEO-safe URL slug from an Arabic product title
const urlSlug = slug.arabicSlug("أفضل مطعم في القاهرة 2026");
```

توجد أمثلة قابلة للتشغيل لكل من Next.js و NestJS و React Hook Form وسير عمل الفواتير في مجلد [`examples/`](examples/).

## حزم ذات صلة

- [`@mohmad-dev/arabic-helpers-js`](https://www.npmjs.com/package/@mohmad-dev/arabic-helpers-js) — أدوات مساعدة للتواريخ والأرقام والنصوص وأرقام الهواتف العربية
