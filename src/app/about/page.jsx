"use client";
import Link from "next/link";
import React from "react";

const page = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center py-16 px-4">
      <div className="bg-white shadow-xl rounded-xl p-10 max-w-3xl w-full">
        <h1 className="text-4xl font-bold text-gray-800 mb-4 text-center">
          About Us
        </h1>

        <p className="text-gray-600 text-lg leading-relaxed text-center">
          Welcome to our website! We are committed to providing high-quality
          services and creating a smooth, user-friendly experience for everyone.
          Our goal is to deliver excellence through creativity, passion, and
          innovation.
        </p>

        <div className="border-t border-gray-300 my-8"></div>

        <h2 className="text-2xl font-semibold mb-3 text-gray-700">
          Who We Are
        </h2>
        <p className="text-gray-600 leading-relaxed">
          We are a dedicated team of developers and designers who believe in
          building impactful digital products. With experience in modern web
          development tools like Next.js, React, TailwindCSS, and more — we
          create solutions that are fast, scalable, and visually appealing.
        </p>

        <h2 className="text-2xl font-semibold mt-6 mb-3 text-gray-700">
          Our Mission
        </h2>
        <p className="text-gray-600 leading-relaxed">
          Our mission is to help businesses and individuals bring their ideas to
          life with clean, modern, and efficient development. We aim to make
          every project meaningful and user-centric.
        </p>

        <div className="mt-8 text-center">
          <Link href='/contact'>
            <button className="px-6 py-3 bg-blue-600 cursor-pointer hover:bg-blue-700 text-white rounded-lg transition">
            Contact Us
          </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default page;
