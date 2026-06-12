import type { Metadata } from "next";
import { Inter, Playfair_Display, Instrument_Serif } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: ["400"],
});

const beautifullyDeliciousScript = localFont({
  variable: "--font-bd-script",
  src: "./fonts/beautifully-delicious-script.woff2",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sangeeta Balaram",
  description: "Words, music, and the spaces in between.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} ${instrumentSerif.variable} ${beautifullyDeliciousScript.variable} antialiased`}
    >
      <body className="bg-[#fafaf9] text-[#1a1a1a] font-sans">{children}</body>
    </html>
  );
}
