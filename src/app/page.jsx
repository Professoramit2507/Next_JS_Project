"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Home() {
  const [card, setCard] = useState([]);
  const [selectedCard, setSelectedCard] = useState(null); // Modal এর জন্য
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetch("/sixCard.json")
      .then((res) => res.json())
      .then((data) => setCard(data));
  }, []);

  const openModal = (item) => {
    setSelectedCard(item);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedCard(null);
  };

  return (
    <div>
      {/* ---------- Banner ---------- */}
      <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans p-6 rounded-2xl mt-6">
        <section
          className="relative w-full h-[90vh] flex items-center rounded-2xl justify-center text-white"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1521737604893-d14cc237f11d')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-opacity-50"></div>

          <div className="relative z-10 max-w-3xl text-white text-center p-6">
            <h1 className="text-5xl md:text-6xl font-extrabold drop-shadow-lg">
              Discover Something Amazing
            </h1>

            <p className="mt-4 text-lg md:text-xl text-white max-w-2xl mx-auto">
              Explore limitless possibilities with stunning design, modern
              technology, and seamless user experience.
            </p>

            <button className="mt-8 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white text-lg font-semibold rounded-xl shadow-xl transition transform hover:scale-105">
              Get Started
            </button>
          </div>
        </section>
      </div>

      {/* ---------- Latest Product ---------- */}
      <h1 className="text-4xl font-bold text-center p-6">Latest Product</h1>

      <div className="grid md:grid-cols-3 grid-cols-1 gap-6 p-6 max-w-6xl mx-auto">
        {card.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl shadow-lg p-4 hover:scale-105 transition cursor-pointer flex flex-col"
            style={{ height: "450px" }}
          >
            <div className="relative w-full h-48 flex-shrink-0">
              <Image
                src={item.image}
                alt={item.title}
                fill
                style={{ objectFit: "cover", borderRadius: "0.75rem" }}
              />
            </div>

            <div className="mt-4 flex-1 flex flex-col justify-between">
              <div>
                <h2 className="text-xl font-bold text-black">{item.title}</h2>
                <p className="text-gray-600 mt-2 text-sm line-clamp-3">
                  {item.description}
                </p>
              </div>

              <div className="mt-4">
                <p className="text-blue-600 font-semibold">{item.price}</p>

                <button
                  onClick={() => openModal(item)}
                  className="mt-3 w-full py-2 bg-green-500 hover:bg-blue-600 text-white rounded-lg font-medium transition"
                >
                  Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ---------- See All Button ---------- */}
      <div className="text-center my-8">
        <Link href="/products">
          <button className="px-6 py-3 bg-blue-500 hover:bg-blue-700 text-white font-semibold rounded-full shadow-lg transition cursor-pointer transform hover:scale-105">
            See All
          </button>
        </Link>
      </div>

      {/* ---------- Modal ---------- */}
      {isModalOpen && selectedCard && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center p-4"
          onClick={closeModal}
        >
          <div
            className="bg-white rounded-xl p-6 w-full max-w-md relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Image */}
            <div className="relative w-full h-56 mb-4">
              <Image
                src={selectedCard.image}
                alt={selectedCard.title}
                fill
                className="object-cover rounded-lg"
              />
            </div>

            <h2 className="text-2xl font-bold mb-2 text-black">
              {selectedCard.title}
            </h2>

            <p className="text-gray-600 mb-4">{selectedCard.description}</p>

            <p className="text-blue-600 text-xl font-semibold mb-4">
              {selectedCard.price}
            </p>

            <button
              className="w-full py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
              onClick={closeModal}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
