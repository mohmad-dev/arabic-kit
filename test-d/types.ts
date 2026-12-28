// Type-level smoke test: root namespaces and every subpath must resolve
// their declarations through the exports map (NodeNext resolution).
import { id, phone, money, words, slug, egyptId } from "@mohmad-dev/arabic-kit";
import { parseEgyptId, type EgyptIdInfo } from "@mohmad-dev/arabic-kit/egypt-id";
import { toE164, type EgyptianOperator } from "@mohmad-dev/arabic-kit/eg-phone";
import { formatMoney, type CurrencyCode } from "@mohmad-dev/arabic-kit/arabic-money";
import { amountToArabicWords, type TafqeetCurrency } from "@mohmad-dev/arabic-kit/arabic-amount-words";
import arabicSlugDefault, { arabicSlug, type ArabicSlugOptions } from "@mohmad-dev/arabic-kit/arabic-slug";

const info: EgyptIdInfo = parseEgyptId("29001011234567");
const e164: string | null = toE164("0111 234 5678");
const currency: CurrencyCode = "EGP";
const formatted: string = formatMoney(123456, { currency });
const tafqeetCurrency: TafqeetCurrency = "EGP";
const inWords: string = amountToArabicWords("1234.56", tafqeetCurrency);
const slugOptions: ArabicSlugOptions = {};
const slugged: string = arabicSlug("مرحبا", slugOptions);
const sluggedDefault: string = arabicSlugDefault("مرحبا");
const operator: EgyptianOperator | null = phone.getOperator("01012345678");

const viaRoot: boolean = id.isValidEgyptId("29001011234567");
const viaLongName: boolean = egyptId.isValidEgyptId("29001011234567");
const viaMoney: string = money.formatMoney(100, { currency: "SAR" });
const viaWords: string = words.numberToArabicWords(7);
const viaSlug: string = slug.arabicSlug("Hello World");

export {
  info, e164, formatted, inWords, slugged, sluggedDefault, operator,
  viaRoot, viaLongName, viaMoney, viaWords, viaSlug,
};
