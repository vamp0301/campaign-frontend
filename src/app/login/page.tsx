"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import API from "../../services/api";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await API.post("/auth/login", {
        email,
        password,
      });

      if (response.data.success) {

        localStorage.setItem(
          "token",
          response.data.token
        );

        localStorage.setItem(
          "user",
          JSON.stringify(response.data.user)
        );

        alert("Login successful");

        router.push("/dashboard");
      }

    } catch (error) {

      if (axios.isAxiosError(error)) {

        console.log("Message:", error.message);
        console.log("Status:", error.response?.status);
        console.log("Data:", error.response?.data);

        alert(
          error.response?.data?.message ||
          "Login failed"
        );

      } else {

        console.log(error);

        alert("Something went wrong");
      }

    } finally {

      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#1F2940] flex items-center justify-center px-6">

      <div className="w-full max-w-md">

        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-white">
            Campaign Broadcast Platform
          </h1>
        </div>

        <div className="bg-[#2A3550] rounded-3xl p-8 shadow-xl">

          <h2 className="text-5xl font-bold text-white mb-3">
            Login
          </h2>

          <p className="text-gray-400 mb-8">
            Access your campaign dashboard.
          </p>

          <form
            onSubmit={handleLogin}
            className="space-y-6"
          >

            <div>
              <label className="text-gray-300 text-sm uppercase">
                Email Address
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                placeholder="name@example.com"
                className="w-full mt-2 p-4 rounded-2xl bg-[#121B31] text-white outline-none"
                required
              />
            </div>

            <div>
              <label className="text-gray-300 text-sm uppercase">
                Password
              </label>

              <input
                type="password"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
                placeholder="********"
                className="w-full mt-2 p-4 rounded-2xl bg-[#121B31] text-white outline-none"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl font-semibold disabled:opacity-50"
            >
              {loading ? "Logging in..." : "Login"}
            </button>

          </form>

          <div className="mt-8 text-center text-gray-400">
            Don&apos;t have an account?{" "}
            <a
              href="/signup"
              className="text-blue-400 font-semibold"
            >
              Sign Up
            </a>
          </div>

        </div>

      </div>

    </div>
  );
}