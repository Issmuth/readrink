"use client";

import { useEffect, useRef } from "react";
import { FireSimple, Snowflake } from "@phosphor-icons/react";
import styles from "./Beverages.module.css";

const hotBeverages = [
  { name: "Espresso Shot", price: 90 },
  { name: "Americano", price: 90 },
  { name: "Macchiato Single", price: 120 },
  { name: "Macchiato Double", price: 150 },
  { name: "Fasting Macchiato", price: 150 },
  { name: "Caramel Macchiato", price: 160 },
  { name: "Latte", price: 150 },
  { name: "Cappuccino", price: 180 },
  { name: "Hot Chocolate", price: 190 },
  { name: "Mocha", price: 160 },
  { name: "Tea with Coffee", price: 100 },
  { name: "Special Tea", price: 150 },
  { name: "Cinnamon Tea", price: 65 },
  { name: "Milk", price: 110 },
  { name: "Mint Tea", price: 65 },
  { name: "Ginger Tea", price: 80 },
  { name: "Yemeni Tea", price: 150 },
];

const specialtyCoffee = [
  { name: "V60", price: "190 (3 cups)" },
  { name: "Jebena Buna", price: "150 (3 cups)" },
  { name: "Steam Buna", price: "50 (per cup)" },
];

const coldDrinks = [
  { name: "Iced Coffee", price: 130 },
  { name: "Iced Latte", price: 190 },
  { name: "Iced Caramel Latte", price: 250 },
  { name: "Iced Cinnamon Latte", price: 220 },
  { name: "Fasting Iced Latte", price: 250 },
  { name: "Creamy Latte", price: 280 },
  { name: "Mint Latte", price: 220 },
  { name: "Iced Mocha", price: 240 },
  { name: "Spanish Latte", price: 250 },
  { name: "Shakarato", price: 200 },
  { name: "Espresso Tonic", price: 250 },
  { name: "Hibiscus Tea", price: 200 },
];

const freshJuice = [
  { name: "Readrink Special", price: 300 },
  { name: "Orange", price: 300 },
  { name: "Pineapple", price: 250 },
  { name: "Strawberry", price: 300 },
  { name: "Papaya", price: 250 },
  { name: "Avocado", price: 250 },
  { name: "Mango", price: 250 },
  { name: "Smoothie", price: 300 },
  { name: "Mixed Juice", price: 300 },
];

const milkshakes = [
  { name: "Strawberry Milkshake", price: 280 },
  { name: "Banana Milkshake", price: 260 },
  { name: "Vanilla Milkshake", price: 300 },
  { name: "Oreo Milkshake", price: 320 },
];

const mojitos = [
  { name: "Strawberry", price: 200 },
  { name: "Cinnamon", price: 200 },
  { name: "Orange", price: 200 },
  { name: "Classic", price: 200 },
  { name: "Pineapple", price: 200 },
  { name: "Lemonade", price: 160 },
  { name: "Blueberry", price: 320 },
  { name: "Passion Fruit", price: 320 },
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
          Our Drinks
        </h2>
        <p className={`section__subtitle ${styles.animate}`}>
          Crafted beverages for every mood
        </p>
        <div className={styles.grid}>
          <div className={`${styles.category} ${styles.hot} ${styles.animate}`}>
            <h3 className={styles.categoryTitle}>
              <FireSimple
                size={32}
                weight="duotone"
                className={styles.categoryIcon}
              />
              Hot Beverages
            </h3>
            <div className={styles.items}>
              {hotBeverages.slice(0, 8).map((drink) => (
                <div key={drink.name} className={styles.card} tabIndex={0}>
                  <h4 className={styles.cardName}>{drink.name}</h4>
                  <span className={styles.price}>{drink.price} ETB</span>
                </div>
              ))}
            </div>
            <h4 className={styles.subCategory}>Specialty Coffee</h4>
            <div className={styles.items}>
              {specialtyCoffee.map((drink) => (
                <div key={drink.name} className={styles.card} tabIndex={0}>
                  <h4 className={styles.cardName}>{drink.name}</h4>
                  <span className={styles.price}>{drink.price}</span>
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
              Cold Drinks
            </h3>
            <div className={styles.items}>
              {coldDrinks.slice(0, 8).map((drink) => (
                <div key={drink.name} className={styles.card} tabIndex={0}>
                  <h4 className={styles.cardName}>{drink.name}</h4>
                  <span className={styles.price}>{drink.price} ETB</span>
                </div>
              ))}
            </div>
            <h4 className={styles.subCategory}>Fresh Juice</h4>
            <div className={styles.items}>
              {freshJuice.slice(0, 4).map((drink) => (
                <div key={drink.name} className={styles.card} tabIndex={0}>
                  <h4 className={styles.cardName}>{drink.name}</h4>
                  <span className={styles.price}>{drink.price} ETB</span>
                </div>
              ))}
            </div>
            <h4 className={styles.subCategory}>Mojitos</h4>
            <div className={styles.items}>
              {mojitos.slice(0, 4).map((drink) => (
                <div key={drink.name} className={styles.card} tabIndex={0}>
                  <h4 className={styles.cardName}>{drink.name}</h4>
                  <span className={styles.price}>{drink.price} ETB</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
