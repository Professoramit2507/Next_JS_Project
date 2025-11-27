
"use client";

import Image from "next/image";
import React, { useEffect, useState } from "react";

const Page = () => {
  const [card, setCard] = useState([]);
  const [selectedCard, setSelectedCard] = useState(null); // For selected card details
  const [isModalOpen, setIsModalOpen] = useState(false); // For modal visibility

  useEffect(() => {
    fetch("/AllCard.json")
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
    <div className="min-h-screen bg-zinc-50 p-6">
      <h1 className="text-4xl font-bold text-center text-black mb-8">All Products</h1>

      {/* ----- Card Grid ----- */}
      <div className="grid md:grid-cols-3 grid-cols-1 gap-6 max-w-6xl mx-auto">
        {card.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl shadow-lg p-4 hover:scale-105 transition cursor-pointer flex flex-col"
            style={{ height: "450px" }} // uniform card height
          >
            {/* Image */}
            <div className="relative w-full h-48 flex-shrink-0">
              <Image
                src={item.image}
                alt={item.title}
                fill
                style={{ objectFit: "cover", borderRadius: "0.75rem" }}
              />
            </div>

            {/* Card Content */}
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
                  className="mt-3 w-full py-2 bg-green-500 hover:bg-blue-600 text-white rounded-lg font-medium transition"
                  onClick={() => openModal(item)}
                >
                  Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {isModalOpen && selectedCard && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center"
          onClick={closeModal}
        >
          <div
            className="bg-white rounded-xl p-6 w-96"
            onClick={(e) => e.stopPropagation()} // Prevents modal from closing if clicked inside
          >
            <div className="relative w-full h-48 flex-shrink-0 mb-4">
              <Image
                src={selectedCard.image}
                alt={selectedCard.title}
                fill
                style={{ objectFit: "cover", borderRadius: "0.75rem" }}
              />
            </div>
            <h2 className="text-2xl font-bold text-black mb-2">{selectedCard.title}</h2>
            <p className="text-gray-600 text-sm">{selectedCard.description}</p>
            <p className="text-xl font-semibold text-blue-600 mt-4">{selectedCard.price}</p>
            <button
              className="mt-4 w-full py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium transition"
              onClick={closeModal}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Page;

