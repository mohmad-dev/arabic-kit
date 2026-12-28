/**
 * POST /api/validate  { "nationalId": "29901150101234", "mobile": "0101 234 5678" }
 * Synthetic data only. Responds with masked values — never echo raw IDs
 * back into logs or responses you do not control.
 */
import { validateEgyptIdDetailed, maskEgyptId } from "@mohmad-dev/egypt-id-js";
import { validateEgyptianMobile, maskEgyptianMobile } from "@mohmad-dev/eg-phone-js"; // [publish-first]

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as {
    nationalId?: unknown;
    mobile?: unknown;
  };
  const nationalId = typeof body.nationalId === "string" ? body.nationalId.trim() : "";
  const mobile = typeof body.mobile === "string" ? body.mobile.trim() : "";

  const id = validateEgyptIdDetailed(nationalId);
  const phone = validateEgyptianMobile(mobile);

  return Response.json(
    {
      nationalId: id.valid && id.info
        ? { valid: true, masked: maskEgyptId(nationalId), governorateEn: id.info.governorateEn, birthDate: id.info.birthDate }
        : { valid: false, errors: id.errors },
      mobile: phone.valid
        ? { valid: true, masked: maskEgyptianMobile(mobile), e164: phone.value.e164, operator: phone.value.operator.name }
        : { valid: false, reason: phone.reason, message: phone.message },
    },
    { status: id.valid && phone.valid ? 200 : 422 },
  );
}
