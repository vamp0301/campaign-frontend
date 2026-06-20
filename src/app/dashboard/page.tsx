"use client";

import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";

export default function DashboardPage() {
  return (
    <div className="flex bg-[#1F2940] min-h-screen">

      <Sidebar />

      <div className="flex-1 p-6">

        <Navbar />

        {/* Header */}
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-white">
            Dashboard
          </h1>

          <p className="text-gray-400 mt-2">
            Monitor campaigns and analytics.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6">

          <div className="bg-[#2A3550] rounded-3xl p-6">
            <h3 className="text-gray-400">Total Campaigns</h3>
            <p className="text-4xl font-bold mt-4 text-white">12</p>
          </div>

          <div className="bg-[#2A3550] rounded-3xl p-6">
            <h3 className="text-gray-400">Pending</h3>
            <p className="text-4xl font-bold mt-4 text-yellow-400">4</p>
          </div>

          <div className="bg-[#2A3550] rounded-3xl p-6">
            <h3 className="text-gray-400">Processing</h3>
            <p className="text-4xl font-bold mt-4 text-blue-400">3</p>
          </div>

          <div className="bg-[#2A3550] rounded-3xl p-6">
            <h3 className="text-gray-400">Completed</h3>
            <p className="text-4xl font-bold mt-4 text-green-400">5</p>
          </div>

        </div>

        {/* Recent Campaigns */}
        <div className="mt-12">

          <h2 className="text-2xl font-semibold text-white mb-6">
            Recent Campaigns
          </h2>

          <div className="bg-[#2A3550] rounded-3xl p-6 overflow-x-auto">

            <table className="w-full">

              <thead>
                <tr className="text-left text-gray-400 border-b border-gray-700">

                  <th className="pb-4">Campaign</th>
                  <th className="pb-4">Status</th>
                  <th className="pb-4">Recipients</th>
                  <th className="pb-4">Broadcaster</th>

                </tr>
              </thead>

              <tbody>

                <tr className="border-b border-gray-800">

                  <td className="py-4 text-white">
                    Festival Offer
                  </td>

                  <td className="py-4 text-yellow-400">
                    Pending
                  </td>

                  <td className="py-4 text-white">
                    350
                  </td>

                  <td className="py-4 text-white">
                    Gauransh
                  </td>

                </tr>

                <tr>

                  <td className="py-4 text-white">
                    Diwali Sale
                  </td>

                  <td className="py-4 text-green-400">
                    Completed
                  </td>

                  <td className="py-4 text-white">
                    700
                  </td>

                  <td className="py-4 text-white">
                    Admin
                  </td>

                </tr>

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>
  );
}