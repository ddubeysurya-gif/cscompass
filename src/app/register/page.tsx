import StudentRegistrationForm from "@/components/auth/student-registration-form";

export const metadata = {
  title: "Create Student Account | CS Compass",
  description: "Create your CS Compass student account.",
};

export default function RegisterPage() {
  return (
    <section className="w-full py-10 sm:py-14">
      <div className="mx-auto w-full max-w-2xl px-4 sm:px-6">
        <div className="mb-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
            CS Compass
          </p>

          <h1 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Create your student account
          </h1>

          <p className="mt-3 text-sm leading-6 text-gray-600 sm:text-base">
            Join CS Compass and take the next step in your learning journey.
          </p>
        </div>

        <StudentRegistrationForm />
      </div>
    </section>
  );
}