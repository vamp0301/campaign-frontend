
"use client";

export default function ReportsPage() {
  return (
    <div className="min-h-screen bg-[#1F2940] text-white p-6">

      <h1 className="text-4xl font-bold mb-8">
        Reports
      </h1>

      <div className="bg-[#2A3550] rounded-3xl p-8 max-w-xl">

        <h2 className="text-2xl font-semibold mb-4">
          Export Campaign Report
        </h2>

        <button className="bg-blue-600 px-6 py-4 rounded-2xl hover:bg-blue-700">
          Export CSV
        </button>

      </div>

    </div>
  );
}