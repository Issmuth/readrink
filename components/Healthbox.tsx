"use client";

import { useEffect, useRef } from "react";
import {
  Grains,
  Carrot,
  AppleLogo,
  Egg,
  Plant,
  Leaf,
  FirstAidKit,
  CheckCircle,
} from "@phosphor-icons/react";
import styles from "./Healthbox.module.css";

const features = [
  "Fresh, seasonal ingredients",
  "Personalized meal options",
  "Weekly subscription available",
  "Dietary accommodations",
];

export default function Healthbox() {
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
      className={`section ${styles.healthbox}`}
      id="healthbox"
      ref={sectionRef}
      aria-labelledby="healthbox-title"
    >
      <div className={styles.shapes} aria-hidden="true">
        <div className={`${styles.shape} ${styles.shape1}`}></div>
        <div className={`${styles.shape} ${styles.shape2}`}></div>
      </div>
      <div className="container">
        <div className={styles.grid}>
          <div className={`${styles.content} ${styles.animate}`}>
            <h2 className={styles.title} id="healthbox-title">
              The Garden
            </h2>
            <p className={styles.subtitle}>Nutrition Meets Delight</p>
            <p className={styles.description}>
              Our Healthbox is more than a meal—it&apos;s a personalized
              nutrition journey. Crafted by certified nutritionists, each box is
              designed to fuel your body and delight your taste buds.
            </p>
            <div className={styles.nutritionist}>
              <FirstAidKit
                size={32}
                weight="duotone"
                className={styles.nutritionistIcon}
              />
              <span className={styles.nutritionistText}>
                Designed by certified nutritionists
              </span>
            </div>
            <ul className={styles.features}>
              {features.map((feature) => (
                <li key={feature} className={styles.feature}>
                  <CheckCircle
                    size={20}
                    weight="bold"
                    className={styles.checkIcon}
                  />
                  {feature}
                </li>
              ))}
            </ul>
            <a href="#contact" className={`btn btn--primary ${styles.cta}`}>
              Start Your Journey
            </a>
          </div>
          <div className={`${styles.visual} ${styles.animate}`}>
            <div className={styles.lunchbox}>
              <div className={styles.lunchboxLid}></div>
              <div className={styles.lunchboxContent}>
                <Grains
                  size={32}
                  weight="duotone"
                  className={`${styles.food} ${styles.food1}`}
                />
                <Carrot
                  size={32}
                  weight="duotone"
                  className={`${styles.food} ${styles.food2}`}
                />
                <AppleLogo
                  size={32}
                  weight="duotone"
                  className={`${styles.food} ${styles.food3}`}
                />
                <Egg
                  size={32}
                  weight="duotone"
                  className={`${styles.food} ${styles.food4}`}
                />
              </div>
            </div>
            <div className={styles.plants} aria-hidden="true">
              <Plant
                size={32}
                weight="duotone"
                className={`${styles.plant} ${styles.plant1}`}
              />
              <Leaf
                size={32}
                weight="duotone"
                className={`${styles.plant} ${styles.plant2}`}
              />
              <Leaf
                size={28}
                weight="duotone"
                className={`${styles.plant} ${styles.plant3}`}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
