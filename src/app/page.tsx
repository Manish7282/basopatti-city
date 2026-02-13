import HeroSection from "@/sections/HeroSection";
import { Inter } from "next/font/google";
import AboutSection from "@/sections/AboutSection";

const inter = Inter({ subsets: ["latin"] });

export default function HomePage() {
  return (
    <main className="pt-20">
      <HeroSection />
      <AboutSection />
    </main>
  );
}
