"use client";

import { useEffect, useRef, useState } from "react";
import { Books, Sparkle, Heart } from "@phosphor-icons/react";
import styles from "./Bookstore.module.css";

const books = [
  { color: "book1", genre: "Fiction", height: "tall" },
  { color: "book2", genre: "Nature", height: "medium" },
  { color: "book3", genre: "Poetry", height: "short" },
  { color: "book4", genre: "History", height: "tall" },
  { color: "book5", genre: "Wellness", height: "medium" },
  { color: "book1", genre: "Mystery", height: "short" },
  { color: "book3", genre: "Travel", height: "medium" },
  { color: "book2", genre: "Cooking", height: "tall" },
];

const highlights = [
  { icon: Books, text: "500+ Titles" },
  { icon: Sparkle, text: "New Arrivals Weekly" },
  { icon: Heart, text: "Staff Picks" },
];

export default function Bookstore() {
  const sectionRef = useRef<HTMLElement>(null);
  const [hoveredBook, setHoveredBook] = useState<number | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add(styles.visible);
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll(`.${styles.animate}`);
    elements?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className={`section ${styles.bookstore}`}
      id="bookstore"
      ref={sectionRef}
      aria-labelledby="bookstore-title"
    >
      {/* Floating decorations */}
      <div className={styles.floatingBooks} aria-hidden="true">
        <span className={styles.floater}>📚</span>
        <span className={styles.floater}>📖</span>
        <span className={styles.floater}>✨</span>
      </div>

      <div className="container">
        <div className={`${styles.badge} ${styles.animate}`}>
          <Sparkle size={16} weight="fill" />
          <span>Curated Collection</span>
        </div>

        <h2 className={`section__title ${styles.animate}`} id="bookstore-title">
          The Discovery
        </h2>
        <p className={`section__subtitle ${styles.animate}`}>
          Find Your Next Adventure
        </p>
        <p className={`${styles.description} ${styles.animate}`}>
          Every book is a door to another world. Browse our curated collection,
          discover hidden gems, and take your favorites home.
        </p>

        {/* Highlights */}
        <div className={`${styles.highlights} ${styles.animate}`}>
          {highlights.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={index} className={styles.highlight}>
                <Icon size={20} weight="duotone" />
                <span>{item.text}</span>
              </div>
            );
          })}
        </div>

        {/* Interactive Shelf */}
        <div className={`${styles.shelfContainer} ${styles.animate}`}>
          <div className={styles.shelfGlow} aria-hidden="true"></div>
          <div className={styles.shelf}>
            {books.map((book, index) => (
              <div
                key={`${book.genre}-${index}`}
                className={`${styles.book} ${styles[book.color]} ${
                  styles[book.height]
                } ${hoveredBook === index ? styles.bookActive : ""}`}
                tabIndex={0}
                role="button"
                aria-label={`${book.genre} book`}
                title={book.genre}
                onMouseEnter={() => setHoveredBook(index)}
                onMouseLeave={() => setHoveredBook(null)}
                onFocus={() => setHoveredBook(index)}
                onBlur={() => setHoveredBook(null)}
              >
                <span className={styles.spine}>{book.genre}</span>
                <span className={styles.genreTag}>{book.genre}</span>
                <span className={styles.bookShine}></span>
              </div>
            ))}
          </div>
          <div className={styles.shelfWood} aria-hidden="true">
            <div className={styles.shelfShadow}></div>
          </div>
        </div>
      </div>
    </section>
  );
}
