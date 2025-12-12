"use client";

import { useEffect, useRef } from "react";
import {
  Bread,
  Grains,
  Cookie,
  BowlFood,
  Leaf,
  Plant,
} from "@phosphor-icons/react";
import styles from "./Food.module.css";

const foodItems = [
  {
    title: "Artisan Sandwiches",
    description: "Fresh-baked bread with premium fillings",
    Icon: Bread,
    highlight: "House-baked daily",
  },
  {
    title: "Garden Salads",
    description: "Crisp greens with house-made dressings",
    Icon: Grains,
    highlight: "Farm-fresh produce",
  },
  {
    title: "Pastry Selection",
    description: "Freshly baked croissants and muffins",
    Icon: Cookie,
    highlight: "Baked every morning",
  },
  {
    title: "Soup of the Day",
    description: "Hearty, homemade comfort in a bowl",
    Icon: BowlFood,
    highlight: "Seasonal recipes",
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
      className={`section ${styles.food}`}
      id="food"
      ref={sectionRef}
      aria-labelledby="food-title"
    >
      <div className={styles.decorations} aria-hidden="true">
        <div className={`${styles.ingredient} ${styles.ingredient1}`}>
          <Leaf size={32} weight="duotone" />
        </div>
        <div className={`${styles.ingredient} ${styles.ingredient2}`}>
          <Plant size={32} weight="duotone" />
        </div>
        <div className={`${styles.ingredient} ${styles.ingredient3}`}>
          <Leaf size={28} weight="duotone" />
        </div>
      </div>
      <div className="container">
        <h2 className={`section__title ${styles.animate}`} id="food-title">
          The Harvest Table
        </h2>
        <p className={`section__subtitle ${styles.animate}`}>
          Fresh from Farm to Your Favorite Spot
        </p>
        <div className={styles.grid}>
          {foodItems.map((item, index) => (
            <article
              key={item.title}
              className={`${styles.card} ${styles.animate}`}
              tabIndex={0}
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              <div className={styles.cardImage}>
                <item.Icon
                  size={64}
                  weight="duotone"
                  className={styles.cardIcon}
                />
              </div>
              <div className={styles.cardContent}>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.cardDescription}>{item.description}</p>
                <span className={styles.cardHighlight}>{item.highlight}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
