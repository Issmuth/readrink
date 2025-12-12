"use client";

import { useEffect, useRef } from "react";
import Logo from "./Logo";
import styles from "./Hero.module.css";

export default function Hero() {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!contentRef.current) return;
      const scrollY = window.scrollY;
      const heroHeight = window.innerHeight;

      if (scrollY > heroHeight) return;

      const contentSpeed = 0.3;
      const contentOffset = scrollY * contentSpeed;
      contentRef.current.style.transform = `translateY(${contentOffset}px)`;

      const fadeStart = 100;
      const fadeEnd = heroHeight * 0.5;
      const opacity = Math.max(
        0,
        1 - (scrollY - fadeStart) / (fadeEnd - fadeStart)
      );
      contentRef.current.style.opacity =
        scrollY < fadeStart ? "1" : String(opacity);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById("beverages");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className={styles.hero} id="hero" aria-label="Welcome to ReadRink">
      <div className={styles.background}>
        <div className={styles.gradient}></div>
        <div className={`${styles.wave} ${styles.wave1}`}></div>
        <div className={`${styles.wave} ${styles.wave2}`}></div>
        <div className={`${styles.wave} ${styles.wave3}`}></div>
      </div>

      <div className={styles.content} ref={contentRef}>
        <div className={styles.logo}>
          <Logo className={styles.logoSvg} width={400} height={48} />
        </div>
        <h1 className="visually-hidden">ReadRink</h1>
        <p className={styles.tagline}>Where Stories Brew & Ideas Grow</p>
        <a
          href="#beverages"
          className={`btn btn--primary ${styles.cta}`}
          onClick={scrollToSection}
        >
          <span>Explore Our World</span>
        </a>
      </div>

      <div className={styles.decorations} aria-hidden="true">
        <div className={`${styles.steam} ${styles.steam1}`}></div>
        <div className={`${styles.steam} ${styles.steam2}`}></div>
        <div className={`${styles.steam} ${styles.steam3}`}></div>
        <div className={`${styles.leaf} ${styles.leaf1}`}></div>
        <div className={`${styles.leaf} ${styles.leaf2}`}></div>
        <div className={`${styles.leaf} ${styles.leaf3}`}></div>
        <div className={`${styles.page} ${styles.page1}`}></div>
        <div className={`${styles.page} ${styles.page2}`}></div>
        <div className={`${styles.page} ${styles.page3}`}></div>
        <div className={styles.cup}></div>
      </div>

      <div className={styles.scrollIndicator} aria-hidden="true">
        <span className={styles.scrollText}>Scroll to explore</span>
        <div className={styles.scrollArrow}></div>
      </div>
    </section>
  );
}
