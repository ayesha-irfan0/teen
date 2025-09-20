import Image from "next/image";
import React from "react";

const Home: React.FC = () => (
  <main className="relative h-[85vh] flex items-center justify-center text-center">
    {/* Background Image */}
    <Image
      src="/eco-hero.jpg"
      alt="Green energy"
      fill
      className="object-cover opacity-40"
      priority
    />

    {/* Overlay Content */}
    <div className="relative z-10 max-w-2xl px-6">
      <h1 className="text-5xl md:text-6xl font-extrabold text-green-400 mb-6">
        Powering a Sustainable Future
      </h1>
      <p className="text-lg text-gray-300 mb-8">
        EcoVision combines technology and sustainability to create greener,
        smarter solutions for tomorrow.
      </p>
      <button className="bg-green-500 text-black px-6 py-3 rounded-lg font-semibold hover:bg-green-400 transition">
        Learn More
      </button>
    </div>
  </main>
);

export default Home;
