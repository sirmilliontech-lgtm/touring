// src/components/WhyTravelWithUs.jsx
import { ShieldCheck, Leaf, Users, Globe, Headphones, Compass } from "lucide-react";
import { motion } from "framer-motion";

const values = [
  { icon: Globe, text: "Authentic Local Experiences" },
  { icon: Compass, text: "Expert Guides" },
  { icon: ShieldCheck, text: "Secure Payments" },
  { icon: Leaf, text: "Eco-Friendly Tours" },
  { icon: Headphones, text: "24/7 Support" },
  { icon: Users, text: "Tailored Packages" },
];

export default function WhyTravelWithUs() {
  return (
    <section
      id="why-travel"
      className="section bg-white scroll-mt-20"
    >
      <div className="container text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-3xl md:text-4xl font-bold text-[var(--color-primary)] mb-10"
        >
          Why Travel With Afrikaan Heartland Adventures
        </motion.h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6">
          {values.map((item, index) => (
            <motion.div
              key={item.text}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col items-center p-4"
            >
              <item.icon className="w-8 h-8 mb-3 text-[var(--color-secondary)]" />
              <p className="font-medium text-sm text-gray-700">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
