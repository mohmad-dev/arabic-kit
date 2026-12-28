import { Injectable } from "@nestjs/common";
import { validateEgyptIdDetailed, maskEgyptId } from "@mohmad-dev/egypt-id-js";
import { validateEgyptianMobile, maskEgyptianMobile } from "@mohmad-dev/eg-phone-js"; // [publish-first]
import { moneyFromAmount, multiplyMoney, sumMoney, addMoney, formatMoney, minorToDecimalString } from "@mohmad-dev/arabic-money-js"; // [publish-first]
import { amountToArabicWords } from "@mohmad-dev/arabic-amount-words-js"; // [publish-first]
import { arabicSlug } from "@mohmad-dev/arabic-slug-js"; // [publish-first]

@Injectable()
export class ArabicService {
  /** Structural validation only; responds with masked values. Synthetic data only. */
  validate(nationalId: string, mobile: string) {
    const id = validateEgyptIdDetailed(nationalId);
    const phone = validateEgyptianMobile(mobile);
    return {
      nationalId: id.valid && id.info
        ? { valid: true, masked: maskEgyptId(nationalId), governorateEn: id.info.governorateEn, birthDate: id.info.birthDate }
        : { valid: false, errors: id.errors },
      mobile: phone.valid
        ? { valid: true, masked: maskEgyptianMobile(mobile), e164: phone.value.e164, operator: phone.value.operator.name }
        : { valid: false, reason: phone.reason, message: phone.message },
    };
  }

  /** Synthetic invoice: totals in integer minor units, tafqeet, slug. */
  invoice() {
    const lines = [
      multiplyMoney(moneyFromAmount("1200.00", "EGP"), 1),
      multiplyMoney(moneyFromAmount("250.50", "EGP"), 2),
      multiplyMoney(moneyFromAmount("499.99", "EGP"), 1),
    ];
    const subtotal = sumMoney(lines, "EGP");
    const vat = multiplyMoney(subtotal, "0.14");
    const total = addMoney(subtotal, vat);
    return {
      invoiceNo: "INV-2026-001",
      subtotal: formatMoney(subtotal),
      vat: formatMoney(vat),
      total: formatMoney(total),
      totalEastern: formatMoney(total, { digits: "eastern" }),
      totalMinorUnits: total.minorUnits,
      tafqeet: amountToArabicWords(minorToDecimalString(total.minorUnits), "EGP", { only: true }),
      slug: arabicSlug("فاتورة شركة النيل للتجارة INV-2026-001"),
    };
  }
}
