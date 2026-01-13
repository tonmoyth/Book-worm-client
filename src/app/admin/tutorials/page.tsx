"use client";

import Footer from "@/componets/footer/footer";

export default function ManageTutorials() {
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">
          Manage Tutorials
        </h1>

        <button className="bg-yellow-500 text-white px-4 py-2 rounded mb-4 hover:bg-yellow-600">
          + Add New Tutorial
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-white rounded-lg shadow overflow-hidden">
              <iframe
                className="w-full h-48"
                src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                title="YouTube video"
                allowFullScreen
              ></iframe>
              <div className="p-2">
                <h3 className="font-semibold text-gray-700">
                  Tutorial {i + 1}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}
