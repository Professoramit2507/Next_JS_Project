"use client";

import Link from "next/link";
import React, { useContext } from "react";
import { AuthContext } from "@/Context/AuthContext";
import { useRouter } from "next/navigation";

const Navbar = () => {
  const { user, signOutUser } = useContext(AuthContext);
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await signOutUser();
      router.push("/login"); // Logout হলে Login পেজে redirect
    } catch (error) {
      console.error("Logout Error:", error);
    }
  };

  return (
    <div className="flex w-full mx-auto justify-center gap-6 p-6 text-black bg-green-200">
      <Link href="/">Home</Link>
      <Link href="/products">Products</Link>
      <Link href="/about">About</Link>
      <Link href="/contact">Contact</Link>
      <Link href="/add-product">Add Product</Link>

      {user ? (
        <>
          <button
            onClick={handleLogout}
            className="bg-red-600 text-white px-4 py-1 rounded hover:bg-red-700 transition"
          >
            Logout
          </button>
        </>
      ) : (
        <>
          <Link href="/login">Login</Link>
          <Link href="/register">Register</Link>
        </>
      )}
    </div>
  );
};

export default Navbar;
