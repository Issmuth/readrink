"use client";

import { useEffect, useRef } from "react";
import { BookOpenText, Briefcase, Buildings } from "@phosphor-icons/react";
import styles from "./Nook.module.css";

const packages = [
  {
    name: "Readers Corner",
    price: "400",
    icon: BookOpenText,
    tagline: "For the bookworms",
    features: ["Up to 3 hours", "1 Hot Beverage"],
  },
  {
    name: "Workers Corner",
    price: "600",
    icon: Briefcase,
    tagline: "Get stuff done",
    features: ["Up to 4 hours", "1 Iced Drink"],
  },
  {
    name: "Office Pass",
    price: "1500",
    icon: Buildings,
    tagline: "Make it your office",
    features: ["Unlimited time", "1 Meal + Water"],
  },
];

export default function Nook() {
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
      className={`section ${styles.nook}`}
      id="nook"
      ref={sectionRef}
      aria-labelledby="nook-title"
    >
      <div
        className={`${styles.curve} ${styles.curveTop}`}
        aria-hidden="true"
      ></div>

      <div className="container">
        <div className={`${styles.header} ${styles.animate}`}>
          <h2 className={styles.title} id="nook-title">
            Your Workspace
          </h2>
          <p className={styles.subtitle}>
            Need a spot to read, work, or just hang? We&apos;ve got you covered.
          </p>
        </div>

        <div className={styles.packages}>
          {packages.map((pkg, index) => {
            const Icon = pkg.icon;
            return (
              <div key={index} className={`${styles.card} ${styles.animate}`}>
                <div className={styles.cardIcon}>
                  <Icon size={32} weight="duotone" />
                </div>
                <h3 className={styles.cardName}>{pkg.name}</h3>
                <p className={styles.cardTagline}>{pkg.tagline}</p>
                <div className={styles.cardPrice}>
                  <span className={styles.priceAmount}>{pkg.price}</span>
                  <span className={styles.priceCurrency}>ETB</span>
                </div>
                <ul className={styles.cardFeatures}>
                  {pkg.features.map((feature, i) => (
                    <li key={i}>{feature}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <p className={`${styles.note} ${styles.animate}`}>
          Staying under 2 hours? No worries, just grab a table anywhere. For
          longer stays, our team will set you up at a workspace table.
        </p>
      </div>

      <div
        className={`${styles.curve} ${styles.curveBottom}`}
        aria-hidden="true"
      ></div>
    </section>
  );
}
