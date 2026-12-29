
"use client";

import { FormEvent, useMemo, useState } from "react";
import { createClient } from "@/lib/supabase/client";

type FormValues = {
  fullName: string;
  email: string;
  countryCode: string;
  mobile: string;
  password: string;
  confirmPassword: string;
  acceptedPolicies: boolean;
};

const initialValues: FormValues = {
  fullName: "",
  email: "",
  countryCode: "+91",
  mobile: "",
  password: "",
  confirmPassword: "",
  acceptedPolicies: false,
};

const countryCodes = [
  { label: "India (+91)", value: "+91" },
  { label: "United States (+1)", value: "+1" },
  { label: "United Kingdom (+44)", value: "+44" },
  { label: "United Arab Emirates (+971)", value: "+971" },
  { label: "Australia (+61)", value: "+61" },
  { label: "Canada (+1)", value: "+1" },
  { label: "Nepal (+977)", value: "+977" },
  { label: "Bangladesh (+880)", value: "+880" },
  { label: "Sri Lanka (+94)", value: "+94" },
  { label: "Other country code", value: "other" },
];

function getPasswordErrors(password: string) {
  return {
    length: password.length >= 8 && password.length <= 64,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    number: /[0-9]/.test(password),
    special: /[^A-Za-z0-9]/.test(password),
  };
}

export default function StudentRegistrationForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const passwordErrors = useMemo(
    () => getPasswordErrors(values.password),
    [values.password]
  );

  const passwordIsValid = Object.values(passwordErrors).every(Boolean);

  const emailIsValid =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim());

  const mobileIsValid = /^[0-9]{7,15}$/.test(values.mobile);

  const nameIsValid = values.fullName.trim().length >= 2;

  const passwordsMatch =
    values.password.length > 0 &&
    values.password === values.confirmPassword;

  const formIsValid =
    nameIsValid &&
    emailIsValid &&
    mobileIsValid &&
    passwordIsValid &&
    passwordsMatch &&
    values.acceptedPolicies;

  function updateField<K extends keyof FormValues>(
    field: K,
    value: FormValues[K]
  ) {
    setValues((previous) => ({
      ...previous,
      [field]: value,
    }));

    setSubmitError("");
  }

  function markTouched(field: string) {
    setTouched((previous) => ({
      ...previous,
      [field]: true,
    }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setTouched({
      fullName: true,
      email: true,
      mobile: true,
      password: true,
      confirmPassword: true,
      acceptedPolicies: true,
    });

    if (!formIsValid || isSubmitting) {
      return;
    }

    setIsSubmitting(true);
    setSubmitError("");

    try {
      const supabase = createClient();

      const { data, error } = await supabase.auth.signUp({
        email: values.email.trim().toLowerCase(),
        password: values.password,
        options: {
          data: {
            full_name: values.fullName.trim(),
            country_code: values.countryCode,
            mobile: values.mobile,
          },
        },
      });

      if (error) {
        throw error;
      }

      if (!data.user) {
        throw new Error(
          "Account creation could not be confirmed. Please try again."
        );
      }

      setSubmitted(true);
    } catch (error) {
      console.error("Student registration error:", error);

      setSubmitError(
        error instanceof Error
          ? error.message
          : "Registration failed. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-2xl text-green-700">
            ✓
          </div>

          <h2 className="mt-5 text-2xl font-bold text-gray-900">
            Registration successful
          </h2>

          <p className="mt-3 text-sm leading-6 text-gray-600">
            Your CS Compass student account has been created successfully.
            You can now sign in using your email address and password.
          </p>
        </div>

        <div className="mt-8 space-y-3 rounded-xl bg-gray-50 p-5">
          <div>
            <p className="text-sm font-semibold text-gray-900">
              Student name
            </p>
            <p className="mt-1 text-sm text-gray-600">
              {values.fullName}
            </p>
          </div>

          <div className="border-t border-gray-200 pt-3">
            <p className="text-sm font-semibold text-gray-900">
              Email address
            </p>
            <p className="mt-1 break-all text-sm text-gray-600">
              {values.email.trim().toLowerCase()}
            </p>
          </div>

          <div className="border-t border-gray-200 pt-3">
            <p className="text-sm font-semibold text-gray-900">
              Mobile number
            </p>
            <p className="mt-1 text-sm text-gray-600">
              {values.countryCode} {values.mobile}
            </p>
          </div>
        </div>

        <a
          href="/login"
          className="mt-6 flex w-full items-center justify-center rounded-lg bg-blue-700 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          Go to student login
        </a>

        <p className="mt-4 text-center text-xs text-gray-500">
          Welcome to CS Compass.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-8"
    >
      <div className="mb-7">
        <h2 className="text-xl font-semibold text-gray-900">
          Student registration
        </h2>
        <p className="mt-1 text-sm text-gray-600">
          Enter your details to create your student profile.
        </p>
      </div>

      <div className="space-y-5">
        {/* Full name */}
        <div>
          <label
            htmlFor="fullName"
            className="mb-2 block text-sm font-medium text-gray-800"
          >
            Full name <span className="text-red-600">*</span>
          </label>

          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            value={values.fullName}
            onChange={(event) =>
              updateField("fullName", event.target.value)
            }
            onBlur={() => markTouched("fullName")}
            placeholder="Enter your full name"
            required
            aria-invalid={touched.fullName && !nameIsValid}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
          />

          {touched.fullName && !nameIsValid && (
            <p className="mt-1.5 text-sm text-red-600">
              Please enter your full name (at least 2 characters).
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="email"
            className="mb-2 block text-sm font-medium text-gray-800"
          >
            Email address <span className="text-red-600">*</span>
          </label>

          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(event) =>
              updateField("email", event.target.value)
            }
            onBlur={() => markTouched("email")}
            placeholder="you@example.com"
            required
            aria-invalid={touched.email && !emailIsValid}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
          />

          {touched.email && !emailIsValid && (
            <p className="mt-1.5 text-sm text-red-600">
              Please enter a valid email address.
            </p>
          )}
        </div>

        {/* Mobile */}
        <div>
          <label
            htmlFor="mobile"
            className="mb-2 block text-sm font-medium text-gray-800"
          >
            Mobile number <span className="text-red-600">*</span>
          </label>

          <div className="flex gap-2">
            <select
              aria-label="Country calling code"
              value={values.countryCode}
              onChange={(event) =>
                updateField("countryCode", event.target.value)
              }
              className="w-[42%] min-w-0 rounded-lg border border-gray-300 bg-white px-2 py-3 text-sm text-gray-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 sm:w-[45%] sm:px-3"
            >
              {countryCodes.map((country, index) => (
                <option
                  key={`${country.value}-${index}`}
                  value={country.value}
                  disabled={country.value === "other"}
                >
                  {country.label}
                </option>
              ))}
            </select>

            <input
              id="mobile"
              name="mobile"
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              value={values.mobile}
              onChange={(event) =>
                updateField(
                  "mobile",
                  event.target.value.replace(/\D/g, "").slice(0, 15)
                )
              }
              onBlur={() => markTouched("mobile")}
              placeholder="Enter mobile number"
              required
              aria-invalid={touched.mobile && !mobileIsValid}
              className="min-w-0 flex-1 rounded-lg border border-gray-300 px-3 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 sm:px-4"
            />
          </div>

          {touched.mobile && !mobileIsValid && (
            <p className="mt-1.5 text-sm text-red-600">
              Enter a valid mobile number containing 7–15 digits.
            </p>
          )}
        </div>

        {/* Password */}
        <div>
          <label
            htmlFor="password"
            className="mb-2 block text-sm font-medium text-gray-800"
          >
            Password <span className="text-red-600">*</span>
          </label>

          <div className="relative">
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              value={values.password}
              onChange={(event) =>
                updateField("password", event.target.value)
              }
              onBlur={() => markTouched("password")}
              placeholder="Create a strong password"
              maxLength={64}
              required
              aria-invalid={touched.password && !passwordIsValid}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 pr-20 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />

            <button
              type="button"
              onClick={() =>
                setShowPassword((previous) => !previous)
              }
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-blue-700 hover:text-blue-900"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          <div className="mt-3 rounded-lg bg-gray-50 p-3">
            <p className="mb-2 text-xs font-semibold text-gray-700">
              Password must contain:
            </p>

            <div className="grid grid-cols-1 gap-2 text-xs sm:grid-cols-2">
              <PasswordRule
                valid={passwordErrors.length}
                text="8–64 characters"
              />
              <PasswordRule
                valid={passwordErrors.uppercase}
                text="One uppercase letter (A–Z)"
              />
              <PasswordRule
                valid={passwordErrors.lowercase}
                text="One lowercase letter (a–z)"
              />
              <PasswordRule
                valid={passwordErrors.number}
                text="One number (0–9)"
              />
              <PasswordRule
                valid={passwordErrors.special}
                text="One special character"
              />
            </div>
          </div>

          {touched.password && !passwordIsValid && (
            <p className="mt-2 text-sm text-red-600">
              Your password does not meet all the requirements.
            </p>
          )}
        </div>

        {/* Confirm password */}
        <div>
          <label
            htmlFor="confirmPassword"
            className="mb-2 block text-sm font-medium text-gray-800"
          >
            Confirm password <span className="text-red-600">*</span>
          </label>

          <div className="relative">
            <input
              id="confirmPassword"
              name="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              autoComplete="new-password"
              value={values.confirmPassword}
              onChange={(event) =>
                updateField("confirmPassword", event.target.value)
              }
              onBlur={() => markTouched("confirmPassword")}
              placeholder="Re-enter your password"
              required
              aria-invalid={
                touched.confirmPassword && !passwordsMatch
              }
              className="w-full rounded-lg border border-gray-300 px-4 py-3 pr-20 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />

            <button
              type="button"
              onClick={() =>
                setShowConfirmPassword((previous) => !previous)
              }
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-blue-700 hover:text-blue-900"
            >
              {showConfirmPassword ? "Hide" : "Show"}
            </button>
          </div>

          {touched.confirmPassword && !passwordsMatch && (
            <p className="mt-1.5 text-sm text-red-600">
              Passwords do not match.
            </p>
          )}
        </div>

        {/* Policy consent */}
        <div>
          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              checked={values.acceptedPolicies}
              onChange={(event) =>
                updateField("acceptedPolicies", event.target.checked)
              }
              onBlur={() => markTouched("acceptedPolicies")}
              required
              className="mt-1 h-4 w-4 shrink-0 rounded border-gray-300 accent-blue-600"
            />

            <span className="text-sm leading-6 text-gray-700">
              I agree to the{" "}
              <a
                href="/terms-of-service"
                className="font-medium text-blue-700 underline underline-offset-2"
              >
                Terms of Service
              </a>{" "}
              and{" "}
              <a
                href="/privacy-policy"
                className="font-medium text-blue-700 underline underline-offset-2"
              >
                Privacy Policy
              </a>
              . <span className="text-red-600">*</span>
            </span>
          </label>

          {touched.acceptedPolicies && !values.acceptedPolicies && (
            <p className="mt-1.5 text-sm text-red-600">
              You must accept the Terms of Service and Privacy Policy to
              continue.
            </p>
          )}
        </div>

        {/* General error */}
        {submitError && (
          <div
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
          >
            {submitError}
          </div>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={!formIsValid || isSubmitting}
          className="flex w-full items-center justify-center rounded-lg bg-blue-700 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-gray-300 disabled:text-gray-600"
        >
          {isSubmitting ? "Creating account..." : "Create student account"}
        </button>

        <p className="text-center text-xs leading-5 text-gray-500">
          Create your CS Compass account using your email address and
          password.
        </p>
      </div>
    </form>
  );
}

function PasswordRule({
  valid,
  text,
}: {
  valid: boolean;
  text: string;
}) {
  return (
    <div className="flex items-center gap-2">
      <span
        aria-hidden="true"
        className={valid ? "font-bold text-green-600" : "text-gray-400"}
      >
        {valid ? "✓" : "○"}
      </span>
      <span className={valid ? "text-green-700" : "text-gray-600"}>
        {text}
      </span>
    </div>
  );
}
