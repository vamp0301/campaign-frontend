import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#1F2940] flex items-center justify-center">
      <div className="text-center">

        <h1 className="text-5xl font-bold text-white mb-6">
          Campaign Broadcast Platform
        </h1>

        <p className="text-gray-400 mb-8">
          Manage campaigns, analytics and reports.
        </p>

        <div className="flex gap-4 justify-center">

          <Link
            href="/login"
            className="bg-blue-600 px-6 py-3 rounded-xl text-white"
          >
            Login
          </Link>

          <Link
            href="/signup"
            className="border border-blue-600 px-6 py-3 rounded-xl text-white"
          >
            Sign Up
          </Link>

        </div>

      </div>
    </div>
  );
}