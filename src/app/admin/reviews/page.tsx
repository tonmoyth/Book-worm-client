"use client";

import Footer from "@/componets/footer/footer";

export default function ModerateReviews() {
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">
          Moderate Reviews
        </h1>

        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="bg-white p-4 rounded-lg shadow mb-4 flex justify-between items-center"
          >
            <div>
              <p className="font-semibold">User {i + 1}</p>
              <p className="text-yellow-500">⭐⭐⭐⭐</p>
              <p className="text-gray-700 mt-1">Loved the book!</p>
            </div>
            <div className="flex gap-2">
              <button className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600">
                Approve
              </button>
              <button className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
      <Footer />
    </div>
  );
}
