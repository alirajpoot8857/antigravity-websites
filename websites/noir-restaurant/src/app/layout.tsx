import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Preloader } from "@/components/layout/Preloader";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { PageTransition } from "@/components/layout/PageTransition";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jakarta",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "NOIR — Modern Dining & Culinary Experience",
    template: "%s | NOIR",
  },
  description:
    "A Different Taste of Luxury. Contemporary European fine dining where architectural restraint, rare seasonal provenance, and timeless elegance meet.",
  keywords: [
    "NOIR restaurant",
    "luxury fine dining",
    "modern European cuisine",
    "tasting menu",
    "chef Alexander Laurent",
  ],
  openGraph: {
    title: "NOIR — Modern Dining & Culinary Experience",
    description: "Where contemporary cuisine meets timeless elegance.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} ${mono.variable}`}
    >
      <body className="noir-grain min-h-screen bg-[#070708] font-sans text-[#F4EFE6] antialiased selection:bg-[#C9A86A]/30 selection:text-[#F4EFE6]">
        <Preloader />
        <ScrollProgress />
        <CustomCursor />
        <Navbar />
        <main className="relative min-h-screen">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
      </body>
    </html>
  );
}
