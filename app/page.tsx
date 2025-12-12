"use client";

import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Beverages from "@/components/Beverages";
import Food from "@/components/Food";
import Nook from "@/components/Nook";
import Bookstore from "@/components/Bookstore";
import Healthbox from "@/components/Healthbox";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Header />
      <main id="main-content">
        <Hero />
        <Beverages />
        <Food />
        <Nook />
        <Bookstore />
        <Healthbox />
      </main>
      <Footer />
    </>
  );
}
