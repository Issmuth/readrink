"use client";

import { useState, useEffect, useRef, FormEvent } from "react";
import {
  EnvelopeSimple,
  PaperPlaneTilt,
  SpinnerGap,
  CheckCircle,
} from "@phosphor-icons/react";
import styles from "./Contact.module.css";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");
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

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        const data = await response.json();
        setErrorMessage(data.error || "Something went wrong");
        setStatus("error");
      }
    } catch {
      setErrorMessage("Failed to send message. Please try again.");
      setStatus("error");
    }
  };

  return (
    <section
      className={styles.contact}
      id="contact"
      ref={sectionRef}
      aria-labelledby="contact-title"
    >
      <div className={styles.container}>
        <div className={`${styles.header} ${styles.animate}`}>
          <div className={styles.iconWrapper}>
            <EnvelopeSimple size={32} weight="duotone" />
          </div>
          <h2 className={styles.title} id="contact-title">
            Get in Touch
          </h2>
          <p className={styles.subtitle}>
            Questions, reservations, or just want to say hi? Drop us a message.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className={`${styles.form} ${styles.animate}`}
        >
          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label htmlFor="name" className={styles.label}>
                Name
              </label>
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className={styles.input}
                placeholder="Your name"
                required
                disabled={status === "loading"}
              />
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="email" className={styles.label}>
                Email
              </label>
              <input
                type="email"
                id="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className={styles.input}
                placeholder="your@email.com"
                required
                disabled={status === "loading"}
              />
            </div>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="message" className={styles.label}>
              Message
            </label>
            <textarea
              id="message"
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              className={styles.textarea}
              placeholder="What's on your mind?"
              rows={5}
              required
              disabled={status === "loading"}
            />
          </div>

          {status === "error" && <p className={styles.error}>{errorMessage}</p>}

          {status === "success" && (
            <div className={styles.success}>
              <CheckCircle size={20} weight="bold" />
              <span>Message sent! We&apos;ll get back to you soon.</span>
            </div>
          )}

          <button
            type="submit"
            className={styles.submitBtn}
            disabled={status === "loading"}
          >
            {status === "loading" ? (
              <>
                <SpinnerGap size={20} className={styles.spinner} />
                <span>Sending...</span>
              </>
            ) : (
              <>
                <PaperPlaneTilt size={20} weight="bold" />
                <span>Send Message</span>
              </>
            )}
          </button>
        </form>

        <div className={`${styles.info} ${styles.animate}`}>
          <p>Or email us directly at</p>
          <a
            href="mailto:hello@readrinkbooksandcoffee.com"
            className={styles.emailLink}
          >
            hello@readrinkbooksandcoffee.com
          </a>
        </div>
      </div>
    </section>
  );
}
