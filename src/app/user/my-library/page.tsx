"use client";

import Footer from "@/componets/footer/footer";

export default function MyLibrary() {
  const shelves = ["Want to Read", "Currently Reading", "Read"];
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-yellow-600 mb-6">My Library</h1>

        {shelves.map((shelf) => (
          <div key={shelf} className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">{shelf}</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {[...Array(6)].map((_, i) => (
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
                    <p className="text-sm text-yellow-500 mt-1">
                      Progress: 40%
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <Footer />
    </div>
  );
}
