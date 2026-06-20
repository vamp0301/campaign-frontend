"use client";

import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="w-72 min-h-screen bg-[#0F172A] border-r border-[#25314E] p-8">

      {/* Logo */}
      <div className="mb-12">
        <h1 className="text-3xl font-bold text-white">
          Campaign
        </h1>

        <p className="text-blue-400 font-medium">
          Broadcast Platform
        </p>
      </div>

      {/* Navigation */}
      <nav className="space-y-3">

        <Link
          href="/dashboard"
          className="block px-5 py-4 rounded-2xl bg-blue-600 text-white font-medium"
        >
          📊 Dashboard
        </Link>

        <Link
          href="/campaigns"
          className="block px-5 py-4 rounded-2xl hover:bg-[#25314E] text-gray-300"
        >
          📢 Campaigns
        </Link>

        <Link
          href="/campaigns/create"
          className="block px-5 py-4 rounded-2xl hover:bg-[#25314E] text-gray-300"
        >
          ➕ Create Campaign
        </Link>

        <Link
          href="/search"
          className="block px-5 py-4 rounded-2xl hover:bg-[#25314E] text-gray-300"
        >
          🔍 Search
        </Link>

        <Link
          href="/reports"
          className="block px-5 py-4 rounded-2xl hover:bg-[#25314E] text-gray-300"
        >
          📈 Reports
        </Link>

        <Link
          href="/profile"
          className="block px-5 py-4 rounded-2xl hover:bg-[#25314E] text-gray-300"
        >
          👤 Profile
        </Link>

        <Link
          href="/settings"
          className="block px-5 py-4 rounded-2xl hover:bg-[#25314E] text-gray-300"
        >
          ⚙️ Settings
        </Link>

      </nav>
    </aside>
  );
}