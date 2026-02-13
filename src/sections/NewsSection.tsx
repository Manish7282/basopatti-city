"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

const newsData = [
  {
    id: 1,
    title: "New Road Development Project Approved",
    date: "June 15, 2026",
    image: "/news1.jpg",
  },
  {
    id: 2,
    title: "Basopatti Cultural Festival Announced",
    date: "July 02, 2026",
    image: "/news2.jpg",
  },
  {
    id: 3,
    title: "Digital Services Portal Launch",
    date: "August 10, 2026",
    image: "/news3.jpg",
  },
];

export default function NewsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Title */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Latest News & Announcements
          </h2>
          <p className="mt-4 text-gray-600">
            Stay updated with recent developments in Basopatti.
          </p>
        </div>

        {/* News Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {newsData.map((news, index) => (
            <motion.div
              key={news.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-gray-50 rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition duration-300"
            >
              <div className="relative h-56 w-full">
                <Image
                  src={news.image}
                  alt={news.title}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="p-6">
                <p className="text-sm text-blue-600 font-medium">
                  {news.date}
                </p>

                <h3 className="mt-2 text-lg font-semibold text-gray-800">
                  {news.title}
                </h3>

                <Link
                  href="/news"
                  className="mt-4 inline-block text-blue-600 font-medium hover:underline"
                >
                  Read More →
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Link
            href="/news"
            className="px-6 py-3 bg-blue-600 text-white rounded-xl shadow-md hover:bg-blue-700 transition"
          >
            View All News
          </Link>
        </div>

      </div>
    </section>
  );
}
