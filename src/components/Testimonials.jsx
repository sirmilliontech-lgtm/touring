// src/components/TestimonialsCarousel.jsx
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, CheckCircle } from "lucide-react";

const testimonials = [
  {
    name: "Alex C",
    country: "UK",
    quote:
      "Bryan has been extremely responsive, detail-minded, and patient. He offered us a lot of assistance in our safari planning! We felt very supported throughout the trip and everything went perfectly.",
    image: "/images/testimonial1.jpg",
    rating: 5,
    date: "2 months ago",
  },
  {
    name: "Marcy N",
    country: "Kenya",
    quote:
      "I highly recommend Gemfinders Safaris — everything was seamless, from booking to the actual experience. The guides were knowledgeable, friendly, and fun to be around!",
    image: "/images/testimonial2.jpg",
    rating: 5,
    date: "3 months ago",
  },
  {
    name: "James M",
    country: "Canada",
    quote:
      "I had a great time with Gemfinders and I look forward to the next adventure. The itinerary was perfectly balanced with adventure, relaxation, and cultural immersion. Can’t wait to come back!",
    image: "/images/testimonial3.jpg",
    rating: 5,
    date: "3 months ago",
  },
  {
    name: "Lara S",
    country: "Germany",
    quote:
      "From the Maasai Mara to Diani, every stop was unforgettable. I loved how every detail was well planned. The staff were welcoming, and the accommodations exceeded expectations.",
    image: "/assets/hero.jpg",
    rating: 5,
    date: "1 month ago",
  },
  {
    name: "Amina R",
    country: "UAE",
    quote:
      "A perfect balance of luxury, nature, and culture. Highly recommended! The entire experience was smooth, and I really appreciated how responsive the team was before and during the trip.",
    image: "/images/testimonial5.jpg",
    rating: 5,
    date: "2 weeks ago",
  },
];

export default function TestimonialsCarousel() {
  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Detect screen size (run client only)
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1024); // mobile + tablet = 1 card
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const next = () => {
    setExpanded(false);
    setIndex((prev) => (prev + 1) % testimonials.length);
  };
  const prev = () => {
    setExpanded(false);
    setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  // Auto-rotate
  useEffect(() => {
    const interval = setInterval(next, 8000);
    return () => clearInterval(interval);
  }, []);

  const renderStars = (rating) => (
    <div className="flex gap-1 mb-1">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${
            i < rating ? "text-yellow-500 fill-yellow-500" : "text-gray-300"
          }`}
        />
      ))}
    </div>
  );

  const truncateWords = (text, count = 30) => {
    const words = text.split(" ");
    return words.length > count ? words.slice(0, count).join(" ") + "..." : text;
  };

  // Visible cards: 1 on mobile/tablet, 3 on large screens
  const visibleTestimonials = isMobile
    ? [testimonials[index]]
    : [
        testimonials[index],
        testimonials[(index + 1) % testimonials.length],
        testimonials[(index + 2) % testimonials.length],
      ];

  return (
    <section id="testimonials" className="bg-white py-16">
      <div className="container mx-auto px-4">
        {/* Heading */}
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-semibold text-yellow-600 flex items-center justify-center gap-2">
            ⭐ Guest Reviews on Google
          </h2>
          <p className="text-gray-600 mt-1">
            Trusted by travelers for private, tailor-made safaris in Kenya
          </p>
        </div>

        {/* Summary + Carousel */}
        <div className="flex flex-col lg:flex-row items-center justify-center gap-8 mb-10">
          {/* Left summary */}
          <div className="text-center lg:text-left">
            <h3 className="text-xl font-bold text-gray-900">EXCELLENT</h3>
            <div className="flex items-center justify-center lg:justify-start mt-1">
              {renderStars(5)}
            </div>
            <p className="text-gray-600 text-sm">
              Based on <span className="font-semibold">48 reviews</span>
            </p>
            <img
              src="/images/google-logo.png"
              alt="Google"
              className="h-8 mx-auto lg:mx-0 mt-2"
            />
          </div>

          {/* Review Carousel */}
          <div className="relative max-w-5xl w-full overflow-hidden">
            {!isMobile && (
              <button
                onClick={prev}
                className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-white border border-gray-200 rounded-full p-2 shadow hover:bg-gray-50 z-10"
                aria-label="Previous reviews"
              >
                <ChevronLeft className="w-5 h-5 text-gray-600" />
              </button>
            )}

            <AnimatePresence initial={false} mode="wait">
              <motion.div
                key={index + (isMobile ? "-m" : "-d")}
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -60 }}
                transition={{ duration: 0.45 }}
                className={`grid ${
                  isMobile ? "grid-cols-1" : "lg:grid-cols-3"
                } gap-5 justify-items-center`}
              >
                {visibleTestimonials.map((t) => {
                  const isExpanded = expanded && expanded === t.name;
                  return (
                    <motion.div
                      key={t.name}
                      layout
                      className="w-full lg:w-64 bg-white border border-gray-200 rounded-2xl shadow-sm p-5 text-left"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <img
                            src={t.image}
                            alt={t.name}
                            className="w-10 h-10 rounded-full object-cover"
                          />
                          <div>
                            <p className="font-semibold text-sm text-gray-900">
                              {t.name}
                            </p>
                            <p className="text-xs text-gray-500">{t.date}</p>
                          </div>
                        </div>
                        <img
                          src="/images/google-icon.png"
                          alt="Google Icon"
                          className="w-5 h-5"
                        />
                      </div>

                      {renderStars(t.rating)}

                      {/* Review text */}
                      <motion.p
                        layout
                        className="text-gray-700 text-sm mb-2"
                        transition={{ duration: 0.25 }}
                      >
                        {isMobile && !isExpanded
                          ? truncateWords(t.quote, 30)
                          : t.quote}
                      </motion.p>

                      {/* Read More */}
                      {isMobile && t.quote.split(" ").length > 30 && (
                        <button
                          onClick={() =>
                            setExpanded((prev) => (prev === t.name ? false : t.name))
                          }
                          className="text-blue-600 text-xs font-medium focus:outline-none"
                        >
                          {isExpanded ? "Show less" : "Read more"}
                        </button>
                      )}

                      <div className="flex items-center gap-1 text-blue-600 text-xs font-medium mt-2">
                        <CheckCircle className="w-3 h-3" />
                        Verified Traveler
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </AnimatePresence>

            {!isMobile && (
              <button
                onClick={next}
                className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-white border border-gray-200 rounded-full p-2 shadow hover:bg-gray-50 z-10"
                aria-label="Next reviews"
              >
                <ChevronRight className="w-5 h-5 text-gray-600" />
              </button>
            )}
          </div>
        </div>

        {/* Footer badge */}
        <div className="flex justify-center mt-6">
          <div className="bg-green-600 text-white text-xs px-4 py-1 rounded-lg flex items-center gap-1 shadow">
            ✅ Verified by Trustindex
          </div>
        </div>
      </div>
    </section>
  );
}
