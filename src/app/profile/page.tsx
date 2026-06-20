
"use client";

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-[#1F2940] text-white p-6">

      <h1 className="text-4xl font-bold mb-8">
        Profile
      </h1>

      <div className="bg-[#2A3550] rounded-3xl p-8 max-w-xl space-y-6">

        <div>
          <p className="text-gray-400">Name</p>
          <h2 className="text-2xl font-bold">
            Gauransh Agarwal
          </h2>
        </div>

        <div>
          <p className="text-gray-400">Email</p>
          <h2 className="text-2xl font-bold">
            gauransh@gmail.com
          </h2>
        </div>

        <div>
          <p className="text-gray-400">Role</p>
          <h2 className="text-2xl font-bold">
            Admin
          </h2>
        </div>

      </div>

    </div>
  );
}