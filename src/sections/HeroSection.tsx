"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 text-white overflow-hidden">

      {/* Background Glow Effect */}
      <div className="absolute w-[500px] h-[500px] bg-white/10 rounded-full blur-3xl top-20 left-10"></div>
      <div className="absolute w-[400px] h-[400px] bg-white/10 rounded-full blur-3xl bottom-10 right-10"></div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">

        {/* Animated Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-extrabold leading-tight"
        >
          Welcome to Basopatti Official Portal
        </motion.h1>

        {/* Animated Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mt-6 text-lg md:text-xl text-white/90"
        >
          Connecting People, Services & Opportunities
        </motion.p>

        {/* Animated Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            href="/tourism"
            className="px-8 py-3 bg-white text-blue-700 font-semibold rounded-xl shadow-lg hover:scale-105 transition-transform duration-300 flex items-center justify-center gap-2"
          >
            Explore Tourism <ArrowRight size={18} />
          </Link>

          <Link
            href="/news"
            className="px-8 py-3 border border-white/40 bg-white/10 backdrop-blur-md rounded-xl hover:bg-white/20 transition duration-300"
          >
            Latest News
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
