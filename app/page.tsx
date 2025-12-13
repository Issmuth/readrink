"use client";

import Header from "@/components/Header";
import Hero from "@/components/Hero";
import MenuBook from "@/components/MenuBook";
import Food from "@/components/Food";
import Nook from "@/components/Nook";
import Bookstore from "@/components/Bookstore";
import Healthbox from "@/components/Healthbox";
import Contact from "@/components/Contact";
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
        <MenuBook />
        <Food />
        <Nook />
        <Bookstore />
        <Healthbox />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
