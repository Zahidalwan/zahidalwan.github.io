"use client";
import { useState, useEffect } from "react";

export default function Main() {
  const images = [
    { src: "1-2.jpg", alt: "Foto 1" },
    { src: "dsc02753.jpg", alt: "Foto 2" },
    { src: "sma.jpg", alt: "Foto 3" },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  // Ganti foto otomatis tiap 3 menit
  useEffect(() => {
    const interval = setInterval(() => {
      nextImage();
    }, 5000); // 10 detik

    return () => clearInterval(interval);
  }, []);

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <main>
      <section
        className="relative flex items-center justify-center m-5 rounded-3xl h-[1000px] bg-center bg-cover"
        style={{
          backgroundImage: `url(${images[currentIndex].src})`,
        }}
      >
        {/* Overlay gelap biar teks lebih terbaca */}
        <div className="absolute inset-0 bg-black/70 rounded-3xl"></div>

        {/* Tulisan di dalam gambar */}
        <div className="relative z-10 p-5 rounded-xl text-white max-w-[700px]">
          <h1 className="text-6xl font-bold text-green-700">SMA AL-IRSYAD</h1>
          <p className="mt-2 text-lg text-green-700">
            Tempat membentuk generasi yang berkarakter, menjunjung tinggi
            kedisiplinan, serta memiliki kepedulian dan tanggung jawab terhadap
            kelestarian lingkungan.
          </p>
          <div className="flex gap-5 mt-5">
            <button className="border-4 border-green-900 rounded-4xl w-[160px] h-[60px] cursor-pointer text-green-700 font-bold hover:bg-green-900 hover:text-white transition-colors duration-300">
              Telusuri
            </button>
          </div>
        </div>

        {/* Tombol Prev */}
        <button
          onClick={prevImage}
          className="absolute top-1/2 left-5 -translate-y-1/2 text-white hover:bg-black/70 w-[100px] h-[100px] rounded-full flex items-center justify-center text-2xl z-10"
        >
          ⬅
        </button>

        {/* Tombol Next */}
        <button
          onClick={nextImage}
          className="absolute top-1/2 right-5 -translate-y-1/2 text-white hover:bg-black/70 w-[100px] h-[100px] rounded-full flex items-center justify-center text-2xl z-10"
        >
          ➡
        </button>
      </section>
    </main>
  );
}
