"use client";

import { useState } from "react";
import API from "../../../services/api";
import axios from "axios";

export default function CreateCampaignPage() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [mobileNumbers, setMobileNumbers] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    try {
      setLoading(true);

      await API.post("/campaigns", {
        name,
        message,
        mobileNumbers: mobileNumbers
          .split("\n")
          .map((num) => num.trim())
          .filter(Boolean),
      });

      alert("Campaign created successfully!");

      setName("");
      setMessage("");
      setMobileNumbers("");
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.log(error.response?.data);

        alert(
          error.response?.data?.message ||
            "Failed to create campaign"
        );
      } else {
        alert("Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#1F2940] text-white p-8">
      <h1 className="text-5xl font-bold mb-3">
        Create Campaign
      </h1>

      <p className="text-gray-400 mb-10">
        Create and broadcast a new campaign.
      </p>

      <form
        onSubmit={handleSubmit}
        className="bg-[#2A3550] rounded-3xl p-8 max-w-4xl"
      >
        <div className="mb-8">
          <label className="block mb-3 text-gray-300">
            CAMPAIGN NAME
          </label>

          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-5 rounded-2xl bg-[#081632]"
            placeholder="Festival Offer"
            required
          />
        </div>

        <div className="mb-8">
          <label className="block mb-3 text-gray-300">
            MESSAGE
          </label>

          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={6}
            className="w-full p-5 rounded-2xl bg-[#081632]"
            placeholder="50% discount available..."
            required
          />
        </div>

        <div className="mb-8">
          <label className="block mb-3 text-gray-300">
            MOBILE NUMBERS
          </label>

          <textarea
            value={mobileNumbers}
            onChange={(e) => setMobileNumbers(e.target.value)}
            rows={6}
            className="w-full p-5 rounded-2xl bg-[#081632]"
            placeholder="9876543210"
            required
          />

          <p className="text-gray-400 mt-3">
            One number per line
          </p>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 px-8 py-4 rounded-2xl disabled:opacity-50"
        >
          {loading ? "Creating..." : "Create Campaign"}
        </button>
      </form>
    </div>
  );
}