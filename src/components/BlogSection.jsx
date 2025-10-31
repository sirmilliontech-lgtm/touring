import { motion } from "framer-motion";
import { Calendar, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const blogPosts = [
  {
    id: 1,
    title: "Top 5 Safari Destinations in Kenya You Can’t Miss",
    excerpt:
      "Discover Kenya’s most breathtaking safari spots, from the majestic Maasai Mara to the hidden gems of Samburu. Experience wildlife, culture, and adventure like never before.",
    image: "/images/blog1.jpg",
    category: "Destinations",
    date: "Oct 15, 2025",
    content: `
      <p>Kenya is home to some of the most iconic safari destinations in Africa...</p>
      <p>From the sweeping savannas of the Maasai Mara to the remote wilderness of Samburu, each offers a unique experience.</p>
      <h3>1. Maasai Mara National Reserve</h3>
      <p>Known for the Great Migration and its rich wildlife diversity...</p>
      <h3>2. Amboseli National Park</h3>
      <p>Get unparalleled views of Mount Kilimanjaro while spotting elephants in their natural habitat.</p>
    `,
  },
  {
    id: 2,
    title: "How to Prepare for Your First African Safari",
    excerpt:
      "Not sure what to pack or expect? Here’s a complete guide to planning, packing, and preparing for your first unforgettable safari experience in East Africa.",
    image: "/images/blog2.jpg",
    category: "Travel Tips",
    date: "Sep 28, 2025",
    content: `
      <p>Planning your first safari can feel overwhelming...</p>
      <p>In this guide, we cover everything from packing essentials to safety tips and photography gear.</p>
    `,
  },
  {
    id: 3,
    title: "Cultural Encounters: Meeting the Maasai People",
    excerpt:
      "Go beyond the game drives. Immerse yourself in the rich traditions, songs, and colors of Kenya’s iconic Maasai community for a truly authentic experience.",
    image: "/images/blog3.jpg",
    category: "Culture",
    date: "Aug 22, 2025",
    content: `
      <p>The Maasai are one of Africa’s most recognized tribes...</p>
      <p>Visitors can experience their culture firsthand through guided village visits and community programs.</p>
    `,
  },
];

export default function BlogSection() {
  return (
    <section id="blog" className="bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        {/* Heading */}
        <div className="text-center mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-bold text-gray-900"
          >
            Travel Stories & Guides
          </motion.h2>
          <p className="text-gray-600 mt-2">
            Explore tips, insights, and stories from real African adventures
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, i) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all flex flex-col"
            >
              {/* Image */}
              <div className="relative">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-56 object-cover"
                />
                <span className="absolute top-3 left-3 bg-yellow-500 text-white text-xs font-semibold px-3 py-1 rounded-full shadow">
                  {post.category}
                </span>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col justify-between flex-grow">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">{post.excerpt}</p>
                </div>

                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center gap-1 text-xs text-gray-500">
                    <Calendar className="w-4 h-4" />
                    {post.date}
                  </div>

                  <Link
                    to={`/blog/${post.id}`}
                    className="flex items-center gap-1 text-blue-600 hover:text-blue-700 text-sm font-medium"
                  >
                    Read More <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
