import Footer from "@/components/footer";
import Header from "@/components/header";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Header>
        <h2 className="font-brand text-hero font-bold">
          <span className="text-blue-800">Speedy Box</span>{" "}
          <span className="text-red-500">US</span>
        </h2>
        <Link href="#" className="text-blue-500 hover:underline font-body">
          About Us
        </Link>
      </Header>
      <section className=" bg-blue-800">
        <div className="w-section">
          {/* Left Side: Branding */}
          <div className="flex w-full flex-col items-center justify-center text-center lg:w-1/2">
            <h1 className="font-brand text-5xl text-white md:text-7xl">
              SpeedyBox
            </h1>

            <h2 className="mt-8 max-w-lg font-hero text-2xl font-semibold text-white md:text-3xl">
              Shop in the USA, Ship to the Philippines
            </h2>

            <p className="mt-4 max-w-md font-body text-lg text-white/90">
              Your one-stop solution for all your shipping needs.
            </p>
          </div>

          {/* Right Side: Login Card */}
          <div className="mt-10 flex w-full items-center justify-center lg:mt-0 lg:w-1/2">
            <div className="card w-full max-w-[500px] text-gray-900">
              <div className="mb-8 flex items-center justify-between gap-4">
                <h2 className="font-h2 text-2xl font-semibold">Log In</h2>
              </div>

              <form className="space-y-5">
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block font-body text-sm"
                  >
                    Email or Username
                  </label>

                  <input
                    id="email"
                    type="text"
                    placeholder="Email or Username"
                    autoComplete="username"
                    className="w-full rounded border border-gray-300 px-4 py-3 outline-none focus:border-blue-800"
                  />
                </div>

                <div>
                  <label
                    htmlFor="password"
                    className="mb-2 block font-body text-sm"
                  >
                    Password
                  </label>

                  <input
                    id="password"
                    type="password"
                    placeholder="Password"
                    autoComplete="current-password"
                    className="w-full rounded border border-gray-300 px-4 py-3 outline-none focus:border-blue-800"
                  />
                </div>

                <div className="text-right">
                  <Link
                    href="/forgot-password"
                    className="text-sm text-red-500 hover:underline"
                  >
                    Forgot Password?
                  </Link>
                </div>

                <button
                  type="submit"
                  className="w-full rounded bg-blue-800 py-3 font-body font-semibold text-white transition-colors hover:bg-blue-800"
                >
                  LOG IN
                </button>
              </form>

              <div className="my-7 flex items-center gap-4">
                <div className="h-px flex-1 bg-gray-200" />
                <span className="text-sm text-gray-400">OR</span>
                <div className="h-px flex-1 bg-gray-200" />
              </div>

              <div className="grid grid-cols12 gap-3">
                <button
                  type="button"
                  className="rounded border border-gray-300 py-3 hover:bg-gray-50"
                >
                  Google
                </button>
              </div>

              <p className="mt-8 text-center font-body text-xs text-gray-500">
                By logging in, you agree to our{" "}
                <Link href="/terms" className="text-blue-800">
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link href="/privacy" className="text-blue-800">
                  Privacy Policy
                </Link>
                .
              </p>

              <p className="mt-8 text-center font-body text-sm text-gray-500">
                New to SpeedyBox?{" "}
                <Link
                  href="/signup"
                  className="font-semibold text-blue-800 hover:underline"
                >
                  Sign Up
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
