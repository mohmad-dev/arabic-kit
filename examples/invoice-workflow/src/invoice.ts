/**
 * Invoice workflow demo (synthetic data only):
 *   line items -> integer-minor-unit totals (arabic-money-js)
 *   -> printed total in western + eastern digits
 *   -> tafqeet "only ... " line (arabic-amount-words-js)
 *   -> URL/file slug (arabic-slug-js)
 *   -> parse the printed total back and prove it round-trips.
 * All three packages are [publish-first] — see ../README.md.
 */
import {
  moneyFromAmount, multiplyMoney, sumMoney, addMoney,
  formatMoney, parseMoney, minorToDecimalString, type Money,
} from "@mohmad-dev/arabic-money-js"; // [publish-first]
import { amountToArabicWords } from "@mohmad-dev/arabic-amount-words-js"; // [publish-first]
import { arabicSlug, makeUniqueSlug } from "@mohmad-dev/arabic-slug-js"; // [publish-first]

interface LineItem { name: string; unitPrice: string; qty: number }

const invoiceNo = "INV-2026-001";
const customer = "شركة النيل للتجارة"; // synthetic customer
const items: LineItem[] = [
  { name: "خدمة استضافة سنوية", unitPrice: "1200.00", qty: 1 },
  { name: "دعم فني شهري", unitPrice: "250.50", qty: 2 },
  { name: "تركيب وإعداد", unitPrice: "499.99", qty: 1 },
];
const VAT_RATE = "0.14"; // string factor: exact, no float drift

const lineTotals: Money[] = items.map((item) =>
  multiplyMoney(moneyFromAmount(item.unitPrice, "EGP"), item.qty));
const subtotal = sumMoney(lineTotals, "EGP");
const vat = multiplyMoney(subtotal, VAT_RATE);
const total = addMoney(subtotal, vat);

const totalText = formatMoney(total);
const totalEastern = formatMoney(total, { digits: "eastern" });
const tafqeet = amountToArabicWords(minorToDecimalString(total.minorUnits), "EGP", { only: true });
const slug = arabicSlug(`فاتورة ${customer} ${invoiceNo}`);
const uniqueSlug = makeUniqueSlug(slug, [slug]); // pretend the first slug is taken

console.log(`فاتورة ${invoiceNo} — ${customer}`);
items.forEach((item, i) =>
  console.log(`  ${item.name} × ${item.qty} = ${formatMoney(lineTotals[i])}`));
console.log(`  المجموع الفرعي: ${formatMoney(subtotal)}`);
console.log(`  ضريبة القيمة المضافة 14%: ${formatMoney(vat)}`);
console.log(`  الإجمالي: ${totalText}  (${totalEastern})`);
console.log(`  ${tafqeet}`);
console.log(`  file: ${uniqueSlug}.pdf`);

function check(label: string, actual: unknown, expected: unknown): void {
  const a = JSON.stringify(actual);
  const e = JSON.stringify(expected);
  if (a !== e) throw new Error(`${label}: expected ${e}, got ${a}`);
  console.log(`ok ${label} => ${a}`);
}
check("subtotal minorUnits", subtotal.minorUnits, 220099);
check("vat minorUnits", vat.minorUnits, 30814);
check("total", totalText, "2,509.13 ج.م.");
check("total eastern", totalEastern, "٢٬٥٠٩٫١٣ ج.م.");
check("tafqeet", tafqeet, "فقط ألفان وخمسمائة وتسعة جنيه مصري وثلاثة عشر قرشًا لا غير");
check("slug", slug, "fatwra-shrka-alnyl-lltjara-inv-2026-001");
check("unique slug", uniqueSlug, "fatwra-shrka-alnyl-lltjara-inv-2026-001-2");
check("parse printed total back", parseMoney(totalText), total);
check("parse eastern total back", parseMoney(totalEastern), total);

console.log("\ninvoice-workflow example: all checks passed");
