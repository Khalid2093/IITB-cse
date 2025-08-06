"use client";

import { useEffect, useState } from "react";

export default function HeroSection() {
  const imgURLs = [
    "url(/office_hero.jpeg)",
    "url(/office_hero2.jpg)",
    "url(/office_hero3.jpg)",
  ];
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) =>
        prevIndex === imgURLs.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000); // Change image every 2 seconds

    return () => clearInterval(interval); // Cleanup interval on component unmount
  }, [imgURLs.length]);
  return (
    <section
      className="relative min-h-screen w-full flex items-end bg-cover bg-center"
      style={{
        backgroundImage: imgURLs[currentImageIndex],
      }}
    >
      {/* Smooth gradient overlay from top to transparent */}
      <div className="absolute top-0 left-0 right-0 h-48 bg-gradient-to-b from-black/70 via-black/40 to-transparent" />
      <div className="relative z-10 max-w-[1600px] mx-auto px-4 md:px-12 pb-6 md:pb-10 w-full flex flex-col items-start justify-end h-full">
        <h1 className="text-white bg-black/50 text-5xl md:text-7xl font-extrabold leading-tight drop-shadow-lg max-w-xl px-4 ">
          Computer
        </h1>
        <h1 className="text-white bg-black/50 text-5xl md:text-7xl font-extrabold leading-tight drop-shadow-lg max-w-xl px-4 ">
          Science
        </h1>
        <h1 className="text-white bg-black/50 text-5xl md:text-7xl font-extrabold leading-tight drop-shadow-lg max-w-xl px-4 ">
          @IITB
        </h1>
      </div>
    </section>
  );
}
