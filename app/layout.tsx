import type { Metadata } from "next";
import { Poppins, Viga } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

const viga = Viga({
  variable: "--font-viga",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TravelGo — Jelajahi Dunia, Temukan Ceritamu",
  description: "Temukan paket perjalanan pilihan dan pengalaman liburan tak terlupakan bersama TravelGo.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${poppins.variable} ${viga.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
