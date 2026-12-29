
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import LogoutButton from "./logout-button";

export default async function DashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    redirect("/login");
  }

  const { data: profile, error: profileError } = await supabase
    .from("student_profiles")
    .select("full_name, email, country_code, mobile")
    .eq("id", user.id)
    .single();


  if (profileError || !profile) {
    return (
      <main className="mx-auto max-w-3xl px-5 py-16">
        <h1 className="text-2xl font-bold text-gray-900">
          Student profile unavailable
        </h1>
<p className="mt-3 text-sm text-gray-600">
  Your account exists, but we could not retrieve its student
  profile. Please contact CS Compass support.
</p>
        <div className="mt-5">
          <LogoutButton />
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <Link
            href="/"
            className="text-xl font-bold text-blue-700"
          >
            CS Compass
          </Link>
          <LogoutButton />
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-5 py-12">
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
          <p className="text-sm font-medium text-blue-700">
            Student dashboard
          </p>

          <h1 className="mt-2 text-3xl font-bold text-gray-900">
            Welcome, {profile.full_name}
          </h1>

          <p className="mt-3 text-gray-600">
            Welcome to your CS Compass student account.
          </p>

          <div className="mt-8 rounded-xl bg-gray-50 p-5">
            <h2 className="text-lg font-semibold text-gray-900">
              Your profile
            </h2>

            <dl className="mt-4 space-y-4 text-sm">
              <div>
                <dt className="font-medium text-gray-500">
                  Full name
                </dt>
                <dd className="mt-1 text-gray-900">
                  {profile.full_name}
                </dd>
              </div>

              <div>
                <dt className="font-medium text-gray-500">
                  Email address
                </dt>
                <dd className="mt-1 break-all text-gray-900">
                  {profile.email}
                </dd>
              </div>

              <div>
                <dt className="font-medium text-gray-500">
                  Mobile number
                </dt>
                <dd className="mt-1 text-gray-900">
                  {profile.country_code} {profile.mobile}
                </dd>
              </div>
            </dl>
          </div>

          <Link
            href="/subjects"
            className="mt-8 inline-flex rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800"
          >
            Explore CS subjects
          </Link>
        </div>
      </div>
    </main>
  );
}
