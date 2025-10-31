import React, { useEffect, useState, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { FaWhatsapp, FaChevronLeft, FaChevronRight, FaMapMarkerAlt, FaClock, FaCalendarAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function FeaturedToursAndPackages() {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showArrows, setShowArrows] = useState(true);
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const hideTimer = useRef(null);
  const navigate = useNavigate();

  // ✅ Fetch featured packages from backend
  useEffect(() => {
    const controller = new AbortController();

    const fetchPackages = async () => {
      try {
        const res = await fetch("https://sirmillion.co.ke/get_featured_packages.php", {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const data = await res.json();
        if (data.success && Array.isArray(data.data)) {
          setPackages(data.data);
        } else {
          setError("Invalid data format for tours and packages.");
        }
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("Fetch error:", err);
          setError("Failed to fetch featured tours and packages. Please try again later.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchPackages();
    return () => controller.abort();
  }, []);

  // 🧭 Auto-hide navigation arrows
  const handleUserActivity = useCallback(() => {
    setShowArrows(true);
    clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => setShowArrows(false), 3000);
  }, []);

  useEffect(() => {
    window.addEventListener("mousemove", handleUserActivity);
    window.addEventListener("touchstart", handleUserActivity);
    handleUserActivity();
    return () => {
      window.removeEventListener("mousemove", handleUserActivity);
      window.removeEventListener("touchstart", handleUserActivity);
      clearTimeout(hideTimer.current);
    };
  }, [handleUserActivity]);

  // Stable Swiper navigation
  const onSwiperInit = useCallback((swiper) => {
    swiper.params.navigation.prevEl = prevRef.current;
    swiper.params.navigation.nextEl = nextRef.current;
    swiper.navigation.init();
    swiper.navigation.update();
  }, []);

  // WhatsApp Inquiry
  const sendToWhatsApp = (pkg) => {
    const phoneNumber = "254798590202";
    const message = `Hello Afrikaan Heartland Adventures! I'm interested in the "${pkg.package_name}" package. Could you share more details?`;
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, "_blank");
  };

  // Navigate to package details
  const handleViewDetails = (pkg) => {
    navigate("/packages", { state: { selected: pkg } });
  };

  return (
    <section
      id="tours-packages"
      className="py-16 bg-gray-50 relative overflow-hidden"
      onMouseMove={handleUserActivity}
      onTouchStart={handleUserActivity}
    >
      <div className="container mx-auto px-6 text-center relative">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-[var(--color-secondary)] mb-6"
        >
          Featured Tours & Packages
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-gray-600 max-w-2xl mx-auto mb-12"
        >
          Discover our most popular adventures — from breathtaking safaris to unforgettable travel experiences across Kenya.
        </motion.p>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="w-12 h-12 border-4 border-[var(--color-accent)] border-t-transparent rounded-full animate-spin"></div>
            <span className="ml-3 text-gray-600">Loading featured packages...</span>
          </div>
        ) : error ? (
          <div className="text-red-500 bg-red-50 p-4 rounded-lg max-w-md mx-auto">{error}</div>
        ) : packages.length > 0 ? (
          <div className="relative group">
            {/* Navigation Arrows */}
            <button
              ref={prevRef}
              aria-label="Previous"
              className={`absolute left-3 top-1/2 -translate-y-1/2 z-30 bg-white/80 text-gray-800 shadow-lg p-3 rounded-full border transition-all duration-500 hover:bg-[var(--color-accent)] hover:text-white ${
                showArrows ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
            >
              <FaChevronLeft size={18} />
            </button>

            <button
              ref={nextRef}
              aria-label="Next"
              className={`absolute right-3 top-1/2 -translate-y-1/2 z-30 bg-white/80 text-gray-800 shadow-lg p-3 rounded-full border transition-all duration-500 hover:bg-[var(--color-accent)] hover:text-white ${
                showArrows ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
            >
              <FaChevronRight size={18} />
            </button>

            {/* Main Swiper */}
            <Swiper
              modules={[Navigation, Pagination, Autoplay]}
              spaceBetween={20}
              slidesPerView={1}
              pagination={{ clickable: true }}
              autoplay={{ delay: 6000, disableOnInteraction: false }}
              loop={packages.length > 1}
              onSwiper={onSwiperInit}
              breakpoints={{
                640: { slidesPerView: 1 },
                768: { slidesPerView: 2 },
                1024: { slidesPerView: 3 },
              }}
              className="pb-16"
            >
              {packages.map((pkg, index) => (
                <SwiperSlide key={index}>
                  <motion.article
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.15 }}
                    viewport={{ once: true }}
                    className="relative rounded-2xl overflow-hidden shadow-lg bg-white transform hover:scale-[1.02] transition-all duration-500"
                  >
                    {/* Inner image carousel */}
                    <Swiper
                      modules={[Pagination, Autoplay]}
                      pagination={{ clickable: true }}
                      autoplay={{ delay: 4000 }}
                      loop={pkg.images?.length > 1}
                      className="h-64"
                    >
                      {(pkg.images || ["/default-tour.jpg"]).map((img, i) => (
                        <SwiperSlide key={i}>
                          <img
                            src={img}
                            alt={pkg.package_name}
                            className="w-full h-64 object-cover"
                            onError={(e) => (e.target.src = "/default-tour.jpg")}
                          />
                        </SwiperSlide>
                      ))}
                    </Swiper>

                    <div className="p-5 text-left">
                      <h3 className="text-xl font-bold text-[var(--color-secondary)] mb-2 line-clamp-1">
                        {pkg.package_name}
                      </h3>

                      <div className="flex flex-wrap items-center gap-3 text-gray-600 text-sm mb-3">
                        <span className="flex items-center gap-1">
                          <FaMapMarkerAlt className="text-[var(--color-accent)]" /> {pkg.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <FaClock className="text-[var(--color-accent)]" /> {pkg.duration} Days
                        </span>
                        <span className="flex items-center gap-1">
                          <FaCalendarAlt className="text-[var(--color-accent)]" /> {pkg.availability}
                        </span>
                      </div>

                      <p className="text-gray-700 text-sm line-clamp-3 mb-3">{pkg.description}</p>

                      <div className="flex items-center justify-between mt-4">
                        <span className="text-lg font-semibold text-[var(--color-accent)]">
                          Ksh={pkg.price}
                        </span>

                        <div className="flex gap-2">
                          <button
                            onClick={() => sendToWhatsApp(pkg)}
                            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold px-3 py-2 rounded-full transition"
                          >
                            <FaWhatsapp /> Inquire
                          </button>
                          <button
                            onClick={() => handleViewDetails(pkg)}
                            className="border border-[var(--color-accent)] text-[var(--color-accent)] hover:bg-[var(--color-accent)] hover:text-white text-sm font-semibold px-3 py-2 rounded-full transition"
                          >
                            View Details
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        ) : (
          <p className="text-gray-500">No featured tours or packages available.</p>
        )}
      </div>
    </section>
  );
}
