
"use client";

export default function Navbar() {

  return (

    <div className="bg-[#2A3550] p-5 rounded-2xl flex justify-between items-center mb-8">

      <div>

        <h1 className="text-white text-2xl font-bold">
          Campaign Broadcast Platform
        </h1>

      </div>

      <div className="flex items-center gap-4">

        <div className="text-right">

          <p className="text-white font-semibold">
            Gauransh Agarwal
          </p>

          <p className="text-gray-400 text-sm">
            Admin
          </p>

        </div>

        <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center">

          G

        </div>

      </div>

    </div>

  );
}