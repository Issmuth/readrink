"use client";

import { useEffect, useRef } from "react";
import { ForkKnife, Coffee, Leaf } from "@phosphor-icons/react";
import styles from "./Food.module.css";

const categories = [
  {
    title: "Breakfast & Brunch",
    Icon: ForkKnife,
    items: [
      "Croissant Sandwich",
      "Scrambled Eggs",
      "Pancakes",
      "French Toast",
      "Chechebsa",
    ],
  },
  {
    title: "Mains & Local",
    Icon: Leaf,
    items: [
      "Chicken Curry",
      "Fried Rice",
      "Readrink Combo",
      "Shiro",
      "Wraps & Sandwiches",
    ],
  },
  {
    title: "Light Bites",
    Icon: Coffee,
    items: [
      "Fresh Salads",
      "Sambusa",
      "French Fries",
      "Croissants",
      "English Cake",
    ],
  },
];

export default function Food() {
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
      className={styles.food}
      id="food"
      ref={sectionRef}
      aria-labelledby="food-title"
    >
      <div className={styles.container}>
        <div className={`${styles.header} ${styles.animate}`}>
          <h2 className={styles.title} id="food-title">
            From Our Kitchen
          </h2>
          <p className={styles.subtitle}>
            Fresh, homemade dishes to fuel your reading sessions
          </p>
        </div>

        <div className={styles.grid}>
          {categories.map((category, index) => {
            const Icon = category.Icon;
            return (
              <div
                key={category.title}
                className={`${styles.card} ${styles.animate}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={styles.cardIcon}>
                  <Icon size={28} weight="duotone" />
                </div>
                <h3 className={styles.cardTitle}>{category.title}</h3>
                <ul className={styles.cardItems}>
                  {category.items.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <p className={`${styles.note} ${styles.animate}`}>
          Check our full menu for prices and more options
        </p>
      </div>
    </section>
  );
}
