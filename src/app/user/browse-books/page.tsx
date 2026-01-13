"use client";

import Footer from "@/componets/footer/footer";

export default function BrowseBooks() {
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-yellow-600 mb-6">
          Browse Books
        </h1>

        {/* Filters */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 space-y-4 md:space-y-0">
          <input
            type="text"
            placeholder="Search by title or author"
            className="w-full md:w-1/3 px-4 py-2 rounded border focus:ring-2 focus:ring-yellow-400"
          />
          <select className="w-full md:w-1/4 px-4 py-2 rounded border focus:ring-2 focus:ring-yellow-400">
            <option value="">All Genres</option>
            <option value="fiction">Fiction</option>
            <option value="mystery">Mystery</option>
            <option value="sci-fi">Sci-Fi</option>
          </select>
        </div>

        {/* Books Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="bg-white rounded-lg shadow hover:shadow-lg overflow-hidden"
            >
              <img
                src={`https://picsum.photos/200/300?random=${i}`}
                alt="Book Cover"
                className="w-full h-48 object-cover"
              />
              <div className="p-2">
                <h3 className="font-semibold text-gray-700">
                  Book Title {i + 1}
                </h3>
                <p className="text-sm text-gray-500">Author Name</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}
