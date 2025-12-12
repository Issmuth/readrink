"use client";

import { useEffect, useRef } from "react";
import {
  Sparkle,
  StarFour,
  FireSimple,
  Snowflake,
} from "@phosphor-icons/react";
import styles from "./Beverages.module.css";

const hotDrinks = [
  {
    name: "Velvet Latte",
    description: "Smooth espresso with steamed milk and a hint of vanilla",
    ingredients: "Espresso, Oat Milk, Vanilla",
    mood: "Comfort & Warmth",
  },
  {
    name: "Spiced Chai",
    description: "Aromatic blend of black tea and warming spices",
    ingredients: "Black Tea, Cinnamon, Cardamom, Ginger",
    mood: "Cozy & Invigorating",
  },
  {
    name: "Mocha Dream",
    description: "Rich chocolate meets bold espresso",
    ingredients: "Espresso, Dark Chocolate, Steamed Milk",
    mood: "Indulgent & Energizing",
  },
  {
    name: "Herbal Calm",
    description: "Soothing chamomile and lavender infusion",
    ingredients: "Chamomile, Lavender, Honey",
    mood: "Peaceful & Relaxing",
  },
];

const coldDrinks = [
  {
    name: "Mint Mojito",
    description: "Fresh mint, lime, and sparkling refreshment",
    ingredients: "Fresh Mint, Lime, Sparkling Water",
    mood: "Refreshing & Uplifting",
  },
  {
    name: "Berry Bliss",
    description: "Mixed berries blended to perfection",
    ingredients: "Strawberry, Blueberry, Raspberry, Yogurt",
    mood: "Sweet & Joyful",
  },
  {
    name: "Cold Brew",
    description: "Smooth, slow-steeped coffee over ice",
    ingredients: "Cold-Steeped Coffee, Ice",
    mood: "Bold & Focused",
  },
  {
    name: "Citrus Splash",
    description: "Orange, lemon, and a touch of honey",
    ingredients: "Orange, Lemon, Honey, Sparkling Water",
    mood: "Bright & Energetic",
  },
];

export default function Beverages() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.visible);
          }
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
      className={`section ${styles.beverages}`}
      id="beverages"
      ref={sectionRef}
      aria-labelledby="beverages-title"
    >
      <div className="container">
        <h2 className={`section__title ${styles.animate}`} id="beverages-title">
          The Alchemy
        </h2>
        <p className={`section__subtitle ${styles.animate}`}>
          Potions & Elixirs for Every Mood
        </p>
        <div className={styles.grid}>
          <div className={`${styles.category} ${styles.hot} ${styles.animate}`}>
            <h3 className={styles.categoryTitle}>
              <FireSimple
                size={32}
                weight="duotone"
                className={styles.categoryIcon}
              />
              Warm Spells
            </h3>
            <div className={styles.items}>
              {hotDrinks.map((drink) => (
                <div key={drink.name} className={styles.card} tabIndex={0}>
                  <h4 className={styles.cardName}>{drink.name}</h4>
                  <p className={styles.cardDescription}>{drink.description}</p>
                  <div className={styles.spell}>
                    <span className={styles.ingredients}>
                      <Sparkle size={14} weight="fill" /> {drink.ingredients}
                    </span>
                    <span className={styles.mood}>
                      <StarFour size={14} weight="fill" /> {drink.mood}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div
            className={`${styles.category} ${styles.cold} ${styles.animate}`}
          >
            <h3 className={styles.categoryTitle}>
              <Snowflake
                size={32}
                weight="duotone"
                className={styles.categoryIcon}
              />
              Cool Enchantments
            </h3>
            <div className={styles.items}>
              {coldDrinks.map((drink) => (
                <div key={drink.name} className={styles.card} tabIndex={0}>
                  <h4 className={styles.cardName}>{drink.name}</h4>
                  <p className={styles.cardDescription}>{drink.description}</p>
                  <div className={styles.spell}>
                    <span className={styles.ingredients}>
                      <Sparkle size={14} weight="fill" /> {drink.ingredients}
                    </span>
                    <span className={styles.mood}>
                      <StarFour size={14} weight="fill" /> {drink.mood}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
