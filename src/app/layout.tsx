import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import { LanguageProvider } from "@/context/LanguageContext";

// import Footer from "@/components/layout/Footer";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });



export const metadata = {
  title: "Basopatti Official Portal",
  description: "Official website of Basopatti City",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
     <body>
  <LanguageProvider>
    <Navbar />
    {children}
    {/* <Footer /> */}
  </LanguageProvider>
</body>
    </html>
  );
}
