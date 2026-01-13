"use client";

import { useState } from "react";
import axiosInstance from "@/lib/axiosInstance";
import { toast } from "react-toastify";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [photo, setPhoto] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  //   console.log({ name, email, password, photo, loading });

  //  const handleRegister = async (e: React.FormEvent) => {
  //    e.preventDefault();
  //    setLoading(true);

  //    try {
  //      let imageUrl = "";
  //      if (photo) {
  //        // Upload photo somewhere (Cloudinary / your server) and get URL
  //        imageUrl = URL.createObjectURL(photo); // placeholder
  //      }

  //      const { data, error } = await authClient.signUp.email({
  //        name,
  //        email,
  //        password,
  //        image: imageUrl, // optional
  //        callbackURL: "http://localhost:3000/auth/login", // redirect after email verification
  //      });

  //      if (error) throw new Error(error.message);

  //      toast.success("Signup successful! Check your email to verify.");
  //      setName("");
  //      setEmail("");
  //      setPassword("");
  //      setPhoto(null);
  //    } catch (err: any) {
  //      toast.error(err.message || "Signup failed");
  //    } finally {
  //      setLoading(false);
  //    }
  //  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        // onSubmit={handleRegister}
        className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md space-y-4"
      >
        <h1 className="text-3xl font-bold text-yellow-500 text-center">
          📚 BookWorm
        </h1>
        <input
          type="text"
          placeholder="Full Name"
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-yellow-400"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Email"
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-yellow-400"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-yellow-400"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <input
          type="file"
          onChange={(e) => setPhoto(e.target.files ? e.target.files[0] : null)}
          className="w-full border rounded-lg px-2 py-1"
        />
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-yellow-500 hover:bg-yellow-600 text-white py-2 rounded-lg transition-colors"
        >
          {loading ? "Registering..." : "Register"}
        </button>
      </form>
    </div>
  );
}
