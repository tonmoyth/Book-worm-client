"use client";

import Footer from "@/componets/footer/footer";

export default function ManageBooks() {
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Manage Books</h1>

        <button className="bg-yellow-500 text-white px-4 py-2 rounded mb-4 hover:bg-yellow-600">
          + Add New Book
        </button>

        <table className="w-full bg-white rounded-lg shadow overflow-hidden">
          <thead className="bg-gray-200">
            <tr>
              <th className="px-4 py-2 text-left">Title</th>
              <th className="px-4 py-2 text-left">Author</th>
              <th className="px-4 py-2 text-left">Genre</th>
              <th className="px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {[...Array(6)].map((_, i) => (
              <tr key={i} className="border-b hover:bg-gray-50">
                <td className="px-4 py-2">Book Title {i + 1}</td>
                <td className="px-4 py-2">Author {i + 1}</td>
                <td className="px-4 py-2">Fiction</td>
                <td className="px-4 py-2 flex gap-2 justify-center">
                  <button className="bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600">
                    Edit
                  </button>
                  <button className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Footer />
    </div>
  );
}
