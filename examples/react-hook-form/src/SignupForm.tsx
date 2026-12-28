import { useForm } from "react-hook-form";
import { validateNationalId, validateMobile, maskedPreview } from "./validators.js";

export interface SignupValues {
  nationalId: string;
  mobile: string;
}

/**
 * Drop this component into any React app. Validation is structural only:
 * a well-formed national ID is not proof it was issued, and the mobile
 * operator is by original prefix (portability may apply).
 */
export function SignupForm({ onSubmit }: { onSubmit?: (v: SignupValues) => void }) {
  const { register, handleSubmit, formState: { errors } } = useForm<SignupValues>();
  return (
    <form onSubmit={handleSubmit((v) => onSubmit?.(v))} noValidate>
      <label>
        الرقم القومي (National ID)
        <input
          inputMode="numeric"
          autoComplete="off"
          placeholder="29901150101234"
          {...register("nationalId", { required: "Required", validate: validateNationalId })}
        />
      </label>
      {errors.nationalId && <p role="alert">{errors.nationalId.message}</p>}
      <label>
        رقم الموبايل (Egyptian mobile)
        <input
          inputMode="tel"
          autoComplete="tel"
          placeholder="0101 234 5678"
          {...register("mobile", { required: "Required", validate: validateMobile })}
        />
      </label>
      {errors.mobile && <p role="alert">{errors.mobile.message}</p>}
      <button type="submit">تسجيل</button>
    </form>
  );
}

export { maskedPreview };
