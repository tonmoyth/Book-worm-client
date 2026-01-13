"use client";

import Link from "next/link";
import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";

export default function UserNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-yellow-500 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <Link href="/dashboard" className="text-2xl font-bold">
          📚 BookWorm
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6 font-medium">
          <Link href="/user/dashboard" className="hover:underline">
            Dashboard
          </Link>
          <Link href="/user/browse-books" className="hover:underline">
            Browse Books
          </Link>
          <Link href="/user/my-library" className="hover:underline">
            My Library
          </Link>
          <Link href="/user/tutorials" className="hover:underline">
            Tutorials
          </Link>
          <Link href="/user/logout" className="hover:underline">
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
        <div className="md:hidden bg-yellow-400 px-4 py-3 space-y-2">
          <Link href="/dashboard" className="block hover:underline">
            Dashboard
          </Link>
          <Link href="/browse-books" className="block hover:underline">
            Browse Books
          </Link>
          <Link href="/my-library" className="block hover:underline">
            My Library
          </Link>
          <Link href="/tutorials" className="block hover:underline">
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
