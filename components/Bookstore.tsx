"use client";

import { useEffect, useRef } from "react";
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

export default function Bookstore() {
  const sectionRef = useRef<HTMLElement>(null);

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
      <div className="container">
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
        <div className={styles.shelfContainer}>
          <div className={styles.shelfWood} aria-hidden="true"></div>
          <div className={styles.shelf}>
            {books.map((book, index) => (
              <div
                key={`${book.genre}-${index}`}
                className={`${styles.book} ${styles[book.color]} ${
                  styles[book.height]
                }`}
                tabIndex={0}
                role="button"
                aria-label={`${book.genre} book`}
                title={book.genre}
              >
                <span className={styles.spine}>{book.genre}</span>
                <span className={styles.genreTag}>{book.genre}</span>
              </div>
            ))}
          </div>
        </div>
        <a
          href="#contact"
          className={`btn btn--secondary ${styles.cta} ${styles.animate}`}
        >
          Visit Our Shelves
        </a>
      </div>
    </section>
  );
}
