"use client";

import Link from "next/link";
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12">

        {/* About */}
        <div>
          <h3 className="text-xl font-bold text-white mb-4">
            Basopatti Portal
          </h3>
          <p className="text-gray-400 leading-relaxed">
            Official digital platform of Basopatti providing
            news, tourism information, public services,
            and community updates.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">
            Quick Links
          </h4>
          <ul className="space-y-2">
            <li><Link href="/" className="hover:text-white">Home</Link></li>
            <li><Link href="/about" className="hover:text-white">About</Link></li>
            <li><Link href="/news" className="hover:text-white">News</Link></li>
            <li><Link href="/tourism" className="hover:text-white">Tourism</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>

        {/* Important Links */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">
            Important Links
          </h4>
          <ul className="space-y-2">
            <li><Link href="#">Government Schemes</Link></li>
            <li><Link href="#">Public Notices</Link></li>
            <li><Link href="#">Tenders</Link></li>
            <li><Link href="#">RTI</Link></li>
            <li><Link href="#">Complaints</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">
            Contact Us
          </h4>
          <ul className="space-y-3 text-gray-400">
            <li className="flex items-center gap-2">
              <MapPin size={16} /> Basopatti, Madhubani, Bihar
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} /> +91 9876543210
            </li>
            <li className="flex items-center gap-2">
              <Mail size={16} /> info@basopatti.in
            </li>
          </ul>

          {/* Social Icons */}
          <div className="flex gap-4 mt-6">
            <Facebook className="cursor-pointer hover:text-white" />
            <Twitter className="cursor-pointer hover:text-white" />
            <Instagram className="cursor-pointer hover:text-white" />
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 mt-12 pt-6 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} Basopatti Official Portal. All rights reserved.
      </div>
    </footer>
  );
}
