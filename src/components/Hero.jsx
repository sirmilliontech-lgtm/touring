import React, { useEffect, useState } from "react";
import heroVideo from "../assets/hero.mp4"; // background video
import heroImage from "../assets/hero.jpg"; // fallback image

export default function Hero() {
  const [isMobile, setIsMobile] = useState(false);

  // Detect mobile screen size
  useEffect(() => {
    const checkScreen = () => setIsMobile(window.innerWidth < 768);
    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  return (
    <section className="relative h-[90vh] w-full overflow-hidden flex items-center justify-center text-center text-white">
      {/* Background Video or Image */}
      {!isMobile ? (
        <video
          className="absolute top-0 left-0 w-full h-full object-cover"
          src={heroVideo}
          autoPlay
          muted
          loop
          playsInline
          poster={heroImage}
        />
      ) : (
        <img
          src={heroImage}
          alt="African landscape adventure"
          className="absolute top-0 left-0 w-full h-full object-cover"
        />
      )}

      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-black/50 bg-gradient-to-t from-black/70 via-transparent to-black/50"></div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-3xl px-6">
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4 drop-shadow-lg">
          Discover the <span className="text-[var(--color-accent)]">Heart</span> of Africa
        </h1>
        <p className="text-lg md:text-xl mb-8 text-gray-200">
          Embark on unforgettable adventures through Kenya’s wild landscapes, culture, and beauty.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a
            href="#tours"
            className="bg-[var(--color-accent)] hover:bg-[var(--color-primary)] text-white font-semibold px-8 py-3 rounded-full transition-all shadow-md"
          >
            Explore Tours
          </a>
          <a
            href="#booking"
            className="bg-white/20 hover:bg-white/30 text-white font-semibold px-8 py-3 rounded-full border border-white/40 backdrop-blur-sm transition-all"
          >
            Book Now
          </a>
        </div>
      </div>

      {/* Decorative bottom gradient */}
      <div className="absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-black/60 to-transparent"></div>
    </section>
  );
}
