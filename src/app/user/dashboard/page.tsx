"use client";

import Footer from "@/componets/footer/footer";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* <UserNavbar /> */}

      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-yellow-600 mb-6">
          Welcome to BookWorm!
        </h1>

        {/* Reading Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
            <h2 className="text-xl font-semibold mb-2">Books Read</h2>
            <p className="text-2xl font-bold text-yellow-500">12</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
            <h2 className="text-xl font-semibold mb-2">Currently Reading</h2>
            <p className="text-2xl font-bold text-yellow-500">3</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
            <h2 className="text-xl font-semibold mb-2">Want to Read</h2>
            <p className="text-2xl font-bold text-yellow-500">7</p>
          </div>
        </div>

        {/* Recommended Books */}
        <h2 className="text-2xl font-semibold mb-4">Recommended for You</h2>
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
