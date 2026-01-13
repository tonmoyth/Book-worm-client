"use client"; // <--- Add this line at the very top

import { useState } from "react";
import Link from "next/link";
import { FiMenu, FiX } from "react-icons/fi";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="bg-gray-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex-shrink-0 text-2xl font-bold text-yellow-400">
            📚 BookWorm
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6 items-center">
            <Link href="/library" className="hover:text-yellow-300">
              My Library
            </Link>
            <Link href="/books" className="hover:text-yellow-300">
              Browse Books
            </Link>
            <Link href="/tutorials" className="hover:text-yellow-300">
              Tutorials
            </Link>
            <Link href="/login" className="hover:text-yellow-300">
              Login
            </Link>
            <Link href="/register" className="hover:text-yellow-300">
              Register
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={toggleMenu} className="focus:outline-none">
              {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-gray-800 px-2 pt-2 pb-3 space-y-1">
          <Link
            href="/library"
            className="block px-3 py-2 rounded hover:bg-gray-700"
          >
            My Library
          </Link>
          <Link
            href="/books"
            className="block px-3 py-2 rounded hover:bg-gray-700"
          >
            Browse Books
          </Link>
          <Link
            href="/tutorials"
            className="block px-3 py-2 rounded hover:bg-gray-700"
          >
            Tutorials
          </Link>
          <Link
            href="/login"
            className="block px-3 py-2 rounded hover:bg-gray-700"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="block px-3 py-2 rounded hover:bg-gray-700"
          >
            Register
          </Link>
        </div>
      )}
    </nav>
  );
}
