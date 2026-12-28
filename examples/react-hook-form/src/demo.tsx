/**
 * Headless demo/test (no bundler needed): exercises the validators exactly
 * as React Hook Form calls them, and server-renders the form component.
 * In a real app you would mount <SignupForm /> with your bundler of choice.
 * Synthetic data only.
 */
import { renderToString } from "react-dom/server";
import { SignupForm } from "./SignupForm.js";
import { validateNationalId, validateMobile, maskedPreview } from "./validators.js";

function check(label: string, actual: unknown, expected: unknown): void {
  const a = JSON.stringify(actual);
  const e = JSON.stringify(expected);
  if (a !== e) throw new Error(`${label}: expected ${e}, got ${a}`);
  console.log(`ok ${label} => ${a}`);
}

check("valid synthetic ID", validateNationalId("29901150101234"), true);
check("short ID rejected", validateNationalId("123"), "National ID must be 14 digits, got 3.");
check("valid synthetic mobile", validateMobile("0101 234 5678"), true);
check("Arabic-Indic digits accepted", validateMobile("٠١٢١٢٣٤٥٦٧٨"), true);
check("bad prefix rejected", validateMobile("01312345678"),
  "Egyptian mobile numbers start with 010, 011, 012, 015.");
check("masked preview", maskedPreview("29901150101234", "0101 234 5678"),
  { id: "299*********34", mobile: "0101****678", e164: "+201012345678" });

const html = renderToString(<SignupForm />);
if (!html.includes("الرقم القومي") || !html.includes('name="nationalId"') || !html.includes('name="mobile"')) {
  throw new Error("form did not render expected fields: " + html);
}
console.log("ok SignupForm server-rendered:", html.slice(0, 160) + "…");
console.log("\nreact-hook-form example: all checks passed");
