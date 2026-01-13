"use client";

import Link from "next/link";
import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";

export default function AdminNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-gray-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <Link href="/admin/dashboard" className="text-2xl font-bold">
          🛠 Admin Panel
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6 font-medium">
          <Link href="/admin/dashboard" className="hover:underline">
            Dashboard
          </Link>
          <Link href="/admin/manage-books" className="hover:underline">
            Manage Books
          </Link>
          <Link href="/admin/manage-genres" className="hover:underline">
            Manage Genres
          </Link>
          <Link href="/admin/manage-users" className="hover:underline">
            Manage Users
          </Link>
          <Link href="/admin/reviews" className="hover:underline">
            Reviews
          </Link>
          <Link href="/admin/tutorials" className="hover:underline">
            Tutorials
          </Link>
          <Link href="/logout" className="hover:underline">
            Logout
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-gray-800 px-4 py-3 space-y-2">
          <Link href="/admin/dashboard" className="block hover:underline">
            Dashboard
          </Link>
          <Link href="/admin/manage-books" className="block hover:underline">
            Manage Books
          </Link>
          <Link href="/admin/manage-genres" className="block hover:underline">
            Manage Genres
          </Link>
          <Link href="/admin/manage-users" className="block hover:underline">
            Manage Users
          </Link>
          <Link
            href="/admin/moderate-reviews"
            className="block hover:underline"
          >
            Reviews
          </Link>
          <Link
            href="/admin/manage-tutorials"
            className="block hover:underline"
          >
            Tutorials
          </Link>
          <Link href="/logout" className="block hover:underline">
            Logout
          </Link>
        </div>
      )}
    </nav>
  );
}
