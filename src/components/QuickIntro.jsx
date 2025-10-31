// src/components/QuickIntro.jsx
import { useState } from "react";
import { Leaf, Compass, Globe, Map, Camera, Users } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function QuickIntro() {
  const [expanded, setExpanded] = useState(false);

  const highlights = [
    {
      icon: Leaf,
      title: "Eco-Conscious Travel",
      desc: "Sustainable, locally rooted adventures that protect nature and empower communities.",
      color: "#2E5E4E", // deep green
    },
    {
      icon: Compass,
      title: "Expert Adventure Guides",
      desc: "Led by seasoned local guides who bring Kenya’s stories, landscapes, and wildlife to life.",
      color: "#C75B12", // warm ochre
    },
    {
      icon: Globe,
      title: "Tailor-Made Experiences",
      desc: "Your journey, your way — crafted around your interests and passions.",
      color: "#2E5E4E",
    },
    {
      icon: Map,
      title: "Immersive Destinations",
      desc: "From savannah safaris to coastal escapes — discover the heart of Kenya.",
      color: "#C75B12",
    },
    {
      icon: Camera,
      title: "Unforgettable Moments",
      desc: "Capture the wild beauty and soulful rhythm of Africa in every experience.",
      color: "#2E5E4E",
    },
    {
      icon: Users,
      title: "Community Impact",
      desc: "Every trip supports local initiatives and cultural preservation.",
      color: "#C75B12",
    },
  ];

  const visibleItems = expanded ? highlights : highlights.slice(0, 3);

  return (
    <section
      id="about"
      className="section bg-gradient-to-b from-[#FAF3E0] via-white to-[#FDF5E6] py-20 scroll-mt-20"
    >
      <div className="container text-center flex flex-col items-center px-6">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-3xl md:text-5xl font-extrabold mb-6 text-[#2E5E4E] tracking-wide"
          style={{ fontFamily: "'Raleway', sans-serif" }}
        >
          Your Gateway to Authentic Kenyan Adventures
        </motion.h2>

        {/* Intro Paragraph */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-lg md:text-xl text-gray-700 leading-relaxed max-w-3xl mb-12 font-light"
          style={{ fontFamily: "'Open Sans', sans-serif" }}
        >
          At{" "}
          <span className="font-semibold text-[#C75B12]">
            Afrikaan Heartland Adventures
          </span>
          , we go beyond safaris — crafting meaningful journeys that connect
          you to Kenya’s vibrant heart. From the Maasai Mara to the Indian Ocean
          coast, our guides bring you closer to wildlife, culture, and the true
          spirit of Africa.
        </motion.p>

        {/* Highlight Cards Grid */}
        <motion.ul
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-10 w-full max-w-6xl"
        >
          <AnimatePresence>
            {visibleItems.map((item, index) => (
              <motion.li
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex flex-col items-center text-center bg-white p-6 rounded-2xl shadow-lg border border-[#F3E2B3] hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div
                  className="flex items-center justify-center w-14 h-14 rounded-full mb-4"
                  style={{
                    backgroundColor: `${item.color}15`,
                    border: `2px solid ${item.color}`,
                  }}
                >
                  <item.icon className="w-8 h-8" style={{ color: item.color }} />
                </div>
                <h3
                  className="font-semibold text-lg text-[#2E5E4E] mb-2"
                  style={{ fontFamily: "'Raleway', sans-serif" }}
                >
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm leading-snug">
                  {item.desc}
                </p>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        {/* Toggle Button */}
        <motion.button
          onClick={() => setExpanded(!expanded)}
          whileTap={{ scale: 0.95 }}
          className="px-6 py-2 rounded-full border-2 border-[#C75B12] text-[#C75B12] font-semibold hover:bg-[#C75B12] hover:text-white transition-colors shadow-md"
          style={{ fontFamily: "'Raleway', sans-serif" }}
        >
          {expanded ? "Show Less ▲" : "Learn More ▼"}
        </motion.button>
      </div>
    </section>
  );
}
