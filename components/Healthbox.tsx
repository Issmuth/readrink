"use client";

import { useEffect, useRef } from "react";
import { Check, Heart, Calendar, Leaf } from "@phosphor-icons/react";
import styles from "./Healthbox.module.css";

const features = [
  "Fresh, seasonal ingredients",
  "Personalized meal options",
  "Monthly subscription available",
  "Dietary accommodations",
];

const boxContents = [
  { label: "Protein", color: "protein" },
  { label: "Grains", color: "grains" },
  { label: "Veggies", color: "veggies" },
  { label: "Fruits", color: "fruits" },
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
      className={styles.healthbox}
      id="healthbox"
      ref={sectionRef}
      aria-labelledby="healthbox-title"
    >
      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Content */}
          <div className={`${styles.content} ${styles.animate}`}>
            <div className={styles.badge}>
              <Heart size={14} weight="fill" />
              <span>Nutrition First</span>
            </div>
            <h2 className={styles.title} id="healthbox-title">
              Healthbox
            </h2>
            <p className={styles.subtitle}>Nutrition Meets Delight</p>
            <p className={styles.description}>
              Our Healthbox is more than a meal—it&apos;s a personalized
              nutrition journey. Crafted by certified nutritionists, each box is
              designed to fuel your body and delight your taste buds.
            </p>

            <div className={styles.highlight}>
              <Calendar size={24} weight="duotone" />
              <span>Designed by certified nutritionists</span>
            </div>

            <ul className={styles.features}>
              {features.map((feature) => (
                <li key={feature} className={styles.feature}>
                  <Check size={18} weight="bold" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          {/* Visual - Modern Box Illustration */}
          <div className={`${styles.visual} ${styles.animate}`}>
            <div className={styles.boxWrapper}>
              {/* The Box */}
              <div className={styles.box}>
                <div className={styles.boxLid}>
                  <div className={styles.lidLabel}>
                    <Leaf size={20} weight="duotone" />
                    <span>HEALTHBOX</span>
                  </div>
                </div>
                <div className={styles.boxBody}>
                  <div className={styles.compartments}>
                    {boxContents.map((item, index) => (
                      <div
                        key={item.label}
                        className={`${styles.compartment} ${
                          styles[item.color]
                        }`}
                        style={{ animationDelay: `${index * 0.2}s` }}
                      >
                        <span>{item.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Decorative elements */}
              <div className={styles.floatingLeaf1}>🥬</div>
              <div className={styles.floatingLeaf2}>🥕</div>
              <div className={styles.floatingLeaf3}>🍎</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
