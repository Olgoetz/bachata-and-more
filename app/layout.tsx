import React from "react";
import { Metadata } from "next";

import "./globals.css";
import { Chivo } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PromoBanner from "@/components/PromoBanner";
import ScrollToTopButton from "@/components/scroll-to-top-button";
import { PRODUCTION_DOMAIN } from "@/lib/constants";

export const metadata: Metadata = {
  metadataBase: new URL(`https://${PRODUCTION_DOMAIN}`),
  title: "Bachata and More",
  description: "Eventkonzept für Bachata, Dance, Body & Mind and Workout",
};

const chivo = Chivo({ subsets: ["latin"] });

export default function RootLayout({
  // Layouts must accept a children prop.
  // This will be populated with nested layouts or pages
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de">
      <body className={chivo.className}>
        <PromoBanner />
        <Navbar />
        {children}
        <Footer />
        <ScrollToTopButton />
      </body>
    </html>
  );
}
