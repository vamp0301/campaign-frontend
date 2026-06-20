"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import API from "../../services/api";

export default function SignupPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");

  const handleSignup = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    try {
      const response = await API.post("/auth/signup", {
        name,
        email,
        password,
        role,
      });

      localStorage.setItem("token", response.data.token);

      alert("Account created successfully");

      router.push("/dashboard");
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        alert(error.response?.data?.message || "Signup failed");
      } else {
        alert("Something went wrong");
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#1F2940] flex items-center justify-center px-6">
      <div className="w-full max-w-xl">

        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-white">
            Campaign Broadcast Platform
          </h1>
        </div>

        <div className="bg-[#2A3550] rounded-3xl p-8 shadow-xl">

          <h2 className="text-5xl font-bold text-white mb-3">
            Create Account
          </h2>

          <p className="text-gray-400 mb-8">
            Start managing your campaigns today.
          </p>

          <form onSubmit={handleSignup} className="space-y-6">

            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-4 rounded-2xl bg-[#121B31] text-white"
            />

            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-4 rounded-2xl bg-[#121B31] text-white"
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-4 rounded-2xl bg-[#121B31] text-white"
            />

            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full p-4 rounded-2xl bg-[#121B31] text-white"
            >
              <option value="user">Standard User</option>
              <option value="admin">Admin Manager</option>
            </select>

            <button
              type="submit"
              className="w-full bg-blue-600 py-4 rounded-2xl font-semibold"
            >
              Create Account
            </button>

          </form>

        </div>
      </div>
    </div>
  );
}