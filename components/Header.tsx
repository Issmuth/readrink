"use client";

import { useState, useEffect } from "react";
import Logo from "./Logo";
import styles from "./Header.module.css";

const navLinks = [
  { href: "#beverages", label: "Drinks" },
  { href: "#food", label: "Food" },
  { href: "#nook", label: "Nook" },
  { href: "#bookstore", label: "Books" },
  { href: "#healthbox", label: "Healthbox" },
  { href: "#contact", label: "Contact" },
];

// Sections with dark backgrounds that need light (cream) logo
const darkSections = ["nook", "contact"];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  // Determine if current section needs light logo
  const needsLightLogo = darkSections.includes(activeSection) && !isScrolled;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-10% 0px -40% 0px", threshold: [0, 0.1, 0.2, 0.3] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    const targetId = href.substring(1);
    const element = document.getElementById(targetId);
    if (element) {
      const headerHeight = 80;
      const targetPosition = element.offsetTop - headerHeight;
      window.scrollTo({ top: targetPosition, behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  return (
    <header
      className={`${styles.header} ${isScrolled ? styles.scrolled : ""} ${
        needsLightLogo ? styles.lightLogo : ""
      }`}
    >
      <nav className={styles.nav} aria-label="Main navigation">
        <a
          href="#hero"
          className={styles.logo}
          onClick={(e) => scrollToSection(e, "#hero")}
          aria-label="ReadRink Home"
        >
          <Logo
            width={120}
            height={16}
            variant={needsLightLogo ? "light" : "dark"}
          />
        </a>

        <button
          className={`${styles.toggle} ${isMenuOpen ? styles.active : ""}`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={isMenuOpen}
        >
          <span className={styles.toggleBar}></span>
          <span className={styles.toggleBar}></span>
          <span className={styles.toggleBar}></span>
        </button>

        <ul
          className={`${styles.menu} ${isMenuOpen ? styles.open : ""}`}
          role="menubar"
        >
          {navLinks.map((link) => (
            <li key={link.href} role="none">
              <a
                href={link.href}
                className={`${styles.link} ${
                  activeSection === link.href.substring(1) ? styles.active : ""
                }`}
                role="menuitem"
                onClick={(e) => scrollToSection(e, link.href)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {isMenuOpen && (
          <div
            className={styles.overlay}
            onClick={() => setIsMenuOpen(false)}
            aria-hidden="true"
          />
        )}
      </nav>
    </header>
  );
}
