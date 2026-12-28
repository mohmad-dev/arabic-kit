/**
 * Server Component: the packages are zero-dependency and run on the server
 * (and in the browser) unchanged. Synthetic data only.
 * Four packages are [publish-first] — see ../README.md.
 */
import { moneyFromAmount, formatMoney } from "@mohmad-dev/arabic-money-js"; // [publish-first]
import { amountToArabicWords } from "@mohmad-dev/arabic-amount-words-js"; // [publish-first]
import { arabicSlug } from "@mohmad-dev/arabic-slug-js"; // [publish-first]

export default function Page() {
  const total = moneyFromAmount("2509.13", "EGP");
  return (
    <main>
      <h1>فاتورة تجريبية</h1>
      <p data-testid="total">الإجمالي: {formatMoney(total)} ({formatMoney(total, { digits: "eastern" })})</p>
      <p data-testid="tafqeet">{amountToArabicWords("2509.13", "EGP", { only: true })}</p>
      <p data-testid="slug" dir="ltr">{arabicSlug("فاتورة شركة النيل للتجارة INV-2026-001")}</p>
      <p>
        جرّب التحقق من الرقم القومي والموبايل:{" "}
        <code dir="ltr">POST /api/validate {"{\"nationalId\":\"29901150101234\",\"mobile\":\"0101 234 5678\"}"}</code>
      </p>
    </main>
  );
}
