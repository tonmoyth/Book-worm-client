"use client";

import Footer from "@/componets/footer/footer";

export default function AdminDashboard() {
  const stats = [
    { title: "Total Books", value: 120 },
    { title: "Total Users", value: 45 },
    { title: "Pending Reviews", value: 8 },
    { title: "Tutorials", value: 12 },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">
          Admin Dashboard
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div
              key={stat.title}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition"
            >
              <h2 className="text-xl font-semibold mb-2">{stat.title}</h2>
              <p className="text-2xl font-bold text-yellow-500">{stat.value}</p>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}
