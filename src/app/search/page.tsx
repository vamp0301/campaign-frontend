

"use client";

export default function SearchPage() {
  return (
    <div className="min-h-screen bg-[#1F2940] text-white p-6">

      <h1 className="text-4xl font-bold mb-8">
        Search Campaigns
      </h1>

      <input
        type="text"
        placeholder="Search by campaign name or status..."
        className="w-full max-w-2xl p-4 rounded-2xl bg-[#2A3550] outline-none"
      />

      <div className="mt-8 bg-[#2A3550] rounded-3xl p-6">

        <h2 className="text-2xl font-semibold mb-4">
          Results
        </h2>

        <p className="text-gray-400">
          Search results will appear here.
        </p>

      </div>

    </div>
  );
}