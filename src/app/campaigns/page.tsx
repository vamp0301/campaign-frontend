"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import API from "../../services/api";

interface Campaign {
  _id: string;
  name: string;
  status: string;
  recipientCount: number;
}

export default function CampaignPage() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCampaigns = async () => {
      try {
        const response = await API.get("/campaigns/my");
        setCampaigns(response.data.campaigns || []);
      } catch (error) {
        console.error("Error fetching campaigns:", error);
      } finally {
        setLoading(false);
      }
    };

    loadCampaigns();
  }, []);

  return (
    <div className="min-h-screen bg-[#1F2940] text-white p-8">

      <div className="flex justify-between items-center mb-10">
        <h1 className="text-5xl font-bold">Campaigns</h1>

        <Link
          href="/campaigns/create"
          className="bg-blue-600 px-6 py-3 rounded-2xl hover:bg-blue-700"
        >
          Create Campaign
        </Link>
      </div>

      <div className="bg-[#2A3550] rounded-3xl p-8">

        <h2 className="text-3xl font-bold mb-8">
          Campaign List
        </h2>

        {loading ? (
          <p className="text-gray-400">Loading...</p>
        ) : campaigns.length === 0 ? (
          <p className="text-gray-400">
            No campaigns found.
          </p>
        ) : (
          <div className="space-y-4">
            {campaigns.map((campaign) => (
              <div
                key={campaign._id}
                className="bg-[#121B31] p-6 rounded-2xl"
              >
                <h3 className="text-2xl font-bold">
                  {campaign.name}
                </h3>

                <p className="text-gray-400 mt-2">
                  Status: {campaign.status}
                </p>

                <p className="text-gray-400">
                  Recipients: {campaign.recipientCount}
                </p>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}