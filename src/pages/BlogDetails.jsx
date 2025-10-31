import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Calendar } from "lucide-react";

const blogPosts = [
  {
    id: 1,
    title: "Top 5 Safari Destinations in Kenya You Can’t Miss",
    image: "/images/blog1.jpg",
    category: "Destinations",
    date: "Oct 15, 2025",
    content: `
      <p>Kenya is home to some of the most iconic safari destinations in Africa. From the sweeping savannas of the Maasai Mara to the remote wilderness of Samburu, each offers a unique experience.</p>
      <h3>1. Maasai Mara National Reserve</h3>
      <p>Known for the Great Migration and its rich wildlife diversity, the Mara is a top choice for any traveler.</p>
      <h3>2. Amboseli National Park</h3>
      <p>Get unparalleled views of Mount Kilimanjaro while spotting elephants in their natural habitat.</p>
      <p>Whether you're a nature lover or a photographer, Kenya’s safari circuit promises unforgettable memories.</p>
    `,
  },
  {
    id: 2,
    title: "How to Prepare for Your First African Safari",
    image: "/images/blog2.jpg",
    category: "Travel Tips",
    date: "Sep 28, 2025",
    content: `
      <p>Planning your first safari can feel overwhelming, but it doesn’t have to be! Here's what you need to know before you go.</p>
      <ul>
        <li>Pack light, breathable clothes.</li>
        <li>Bring binoculars and a good camera.</li>
        <li>Stay hydrated and use sunscreen.</li>
      </ul>
      <p>Preparation is the key to a stress-free adventure!</p>
    `,
  },
  {
    id: 3,
    title: "Cultural Encounters: Meeting the Maasai People",
    image: "/images/blog3.jpg",
    category: "Culture",
    date: "Aug 22, 2025",
    content: `
      <p>The Maasai are one of Africa’s most recognized tribes. Visiting their communities offers a deep look into Kenya’s heritage.</p>
      <p>Travelers can experience Maasai dances, traditional crafts, and local cuisine while supporting community-led tourism.</p>
    `,
  },
];

export default function BlogDetails() {
  const { id } = useParams();
  const post = blogPosts.find((b) => b.id === Number(id));

  if (!post) return <div className="p-10 text-center">Blog not found.</div>;

  const related = blogPosts.filter((b) => b.id !== post.id).slice(0, 3);

  return (
    <section className="bg-gray-50 py-16 px-4 md:px-0">
      <div className="container mx-auto max-w-5xl">
      
        <div className="text-sm text-gray-500 mb-6">
          <Link to="/" className="hover:text-blue-600">Home</Link> &nbsp;›&nbsp;
          <Link to="/#blog" className="hover:text-blue-600">Our Blog</Link> &nbsp;›&nbsp;
          <span className="text-gray-700">{post.title}</span>
        </div>

      
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-2xl shadow-lg overflow-hidden"
        >
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-80 object-cover"
          />
          <div className="p-8">
            <h1 className="text-3xl font-bold mb-3">{post.title}</h1>
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
              <Calendar className="w-4 h-4" /> {post.date}
              <span className="ml-4 bg-yellow-500 text-white px-2 py-0.5 rounded text-xs">
                {post.category}
              </span>
            </div>
            <div
              className="prose prose-lg text-gray-700"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </div>
        </motion.div>

    
        <div className="mt-12">
          <h2 className="text-2xl font-semibold mb-6 text-gray-900">
            More from Our Blog
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {related.map((b) => (
              <Link
                key={b.id}
                to={`/blog/${b.id}`}
                className="bg-white rounded-xl shadow hover:shadow-md transition overflow-hidden"
              >
                <img
                  src={b.image}
                  alt={b.title}
                  className="w-full h-40 object-cover"
                />
                <div className="p-4">
                  <h3 className="text-md font-semibold mb-1 text-gray-800">
                    {b.title}
                  </h3>
                  <p className="text-sm text-gray-600 line-clamp-2">
                    {b.category} • {b.date}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
