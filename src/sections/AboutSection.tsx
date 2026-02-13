"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function AboutSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

        {/* Left Image */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="relative w-full h-[350px] md:h-[450px]"
        >
          <Image
            src="/city.jpg"  // Put your image inside public folder
            alt="Basopatti City"
            fill
            className="object-cover rounded-2xl shadow-lg"
          />
        </motion.div>

        {/* Right Content */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            About Basopatti
          </h2>

          <p className="mt-6 text-gray-600 leading-relaxed">
            Basopatti is a culturally rich town located in the Madhubani district 
            of Bihar. Known for its peaceful environment and vibrant traditions, 
            it serves as an important administrative and social center in the region.
          </p>

          <p className="mt-4 text-gray-600 leading-relaxed">
            Our mission is to digitally connect the people of Basopatti by 
            providing easy access to services, news, tourism information, 
            and local business directories.
          </p>

          <button className="mt-8 px-6 py-3 bg-blue-600 text-white rounded-xl shadow-md hover:bg-blue-700 transition duration-300">
            Learn More
          </button>
        </motion.div>

      </div>
    </section>
  );
}
