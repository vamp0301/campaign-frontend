



"use client";

export default function CampaignDetailsPage() {
  return (
    <div className="min-h-screen bg-[#1F2940] text-white p-6">

      {/* Header */}
      <div className="mb-10">

        <h1 className="text-4xl font-bold">
          Campaign Details
        </h1>

        <p className="text-gray-400 mt-2">
          View complete information about this campaign.
        </p>

      </div>

      {/* Details Card */}
      <div className="bg-[#2A3550] rounded-3xl p-8 max-w-4xl">

        <div className="grid md:grid-cols-2 gap-8">

          <div>
            <p className="text-gray-400">Campaign Name</p>
            <h2 className="text-2xl font-bold mt-2">
              Festival Offer
            </h2>
          </div>

          <div>
            <p className="text-gray-400">Status</p>
            <h2 className="text-yellow-400 text-2xl font-bold mt-2">
              Pending
            </h2>
          </div>

          <div>
            <p className="text-gray-400">Recipient Count</p>
            <h2 className="text-2xl font-bold mt-2">
              350
            </h2>
          </div>

          <div>
            <p className="text-gray-400">Broadcaster</p>
            <h2 className="text-2xl font-bold mt-2">
              Gauransh Agarwal
            </h2>
          </div>

          <div>
            <p className="text-gray-400">Created Date</p>
            <h2 className="text-2xl font-bold mt-2">
              07 June 2026
            </h2>
          </div>

        </div>

        {/* Message */}
        <div className="mt-10">

          <p className="text-gray-400 mb-3">
            Message
          </p>

          <div className="bg-[#121B31] rounded-2xl p-5">
            50% discount available on all products.
          </div>

        </div>

        {/* Mobile Numbers */}
        <div className="mt-10">

          <p className="text-gray-400 mb-3">
            Mobile Numbers
          </p>

          <div className="bg-[#121B31] rounded-2xl p-5 space-y-2">

            <p>9876543210</p>
            <p>9123456789</p>
            <p>9988776655</p>

          </div>

        </div>

      </div>

    </div>
  );
}