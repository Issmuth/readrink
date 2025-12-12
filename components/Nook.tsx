"use client";

import { useEffect, useRef } from "react";
import { BookOpenText, Coffee, CheckCircle } from "@phosphor-icons/react";
import styles from "./Nook.module.css";

const amenities = [
  "Comfortable seating",
  "Warm ambient lighting",
  "Quiet atmosphere",
  "Power outlets",
  "Free Wi-Fi",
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
      <div className={styles.wrapper}>
        <div className={`${styles.content} ${styles.animate}`}>
          <h2 className={styles.title} id="nook-title">
            The Sanctuary
          </h2>
          <p className={styles.subtitle}>Your Cozy Corner Awaits</p>
          <p className={styles.description}>
            Sink into plush seating, surrounded by the gentle rustle of pages
            and the aroma of fresh coffee. Whether you&apos;re diving into a
            novel or powering through work, find your perfect spot.
          </p>
          <ul className={styles.amenities}>
            {amenities.map((amenity) => (
              <li key={amenity} className={styles.amenity}>
                <CheckCircle
                  size={20}
                  weight="bold"
                  className={styles.checkIcon}
                />
                {amenity}
              </li>
            ))}
          </ul>
        </div>
        <div className={`${styles.visual} ${styles.animate}`}>
          <div className={styles.window}>
            <div className={styles.scene}>
              <BookOpenText
                size={48}
                weight="duotone"
                className={styles.icon}
              />
              <Coffee
                size={48}
                weight="duotone"
                className={`${styles.icon} ${styles.iconCoffee}`}
              />
            </div>
          </div>
          <div className={styles.glow}></div>
          <div className={styles.dust}></div>
          <div className={`${styles.dust} ${styles.dust2}`}></div>
        </div>
      </div>
      <div
        className={`${styles.curve} ${styles.curveBottom}`}
        aria-hidden="true"
      ></div>
    </section>
  );
}
