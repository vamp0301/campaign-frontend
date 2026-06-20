"use client";

import { useState } from "react";

export default function SettingsPage() {
  const [name, setName] = useState("Gauransh Agarwal");
  const [email, setEmail] = useState("gauransh@example.com");
  const [theme, setTheme] = useState("Dark");

  const handleSave = () => {
    alert("Settings saved successfully!");
  };

  return (
    <div className="min-h-screen bg-[#1F2940] text-white p-8">

      {/* Header */}
      <div className="mb-10">
        <h1 className="text-5xl font-bold">
          Settings
        </h1>

        <p className="text-gray-400 mt-2">
          Manage your account preferences.
        </p>
      </div>

      {/* Settings Card */}
      <div className="bg-[#2A3550] rounded-3xl p-8 max-w-3xl">

        {/* Name */}
        <div className="mb-6">
          <label className="block text-gray-300 mb-2">
            Full Name
          </label>

          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-4 rounded-2xl bg-[#121B31] outline-none"
          />
        </div>

        {/* Email */}
        <div className="mb-6">
          <label className="block text-gray-300 mb-2">
            Email Address
          </label>

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-4 rounded-2xl bg-[#121B31] outline-none"
          />
        </div>

        {/* Theme */}
        <div className="mb-8">
          <label className="block text-gray-300 mb-2">
            Theme
          </label>

          <select
            value={theme}
            onChange={(e) => setTheme(e.target.value)}
            className="w-full p-4 rounded-2xl bg-[#121B31] outline-none"
          >
            <option>Dark</option>
            <option>Light</option>
          </select>
        </div>

        {/* Password Section */}
        <div className="border-t border-gray-700 pt-8">

          <h2 className="text-2xl font-bold mb-6">
            Change Password
          </h2>

          <input
            type="password"
            placeholder="Current Password"
            className="w-full p-4 rounded-2xl bg-[#121B31] mb-4 outline-none"
          />

          <input
            type="password"
            placeholder="New Password"
            className="w-full p-4 rounded-2xl bg-[#121B31] mb-4 outline-none"
          />

          <input
            type="password"
            placeholder="Confirm New Password"
            className="w-full p-4 rounded-2xl bg-[#121B31] outline-none"
          />
        </div>

        {/* Save Button */}
        <button
          onClick={handleSave}
          className="mt-8 bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-2xl font-semibold"
        >
          Save Settings
        </button>

      </div>
    </div>
  );
}