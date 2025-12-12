"use client";

import {
  CaretUp,
  InstagramLogo,
  FacebookLogo,
  XLogo,
} from "@phosphor-icons/react";
import Logo from "./Logo";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="footer" id="contact">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <Logo width={150} height={20} className="footer__logo-svg" />
            <p className="footer__tagline">Where Stories Brew & Ideas Grow</p>
          </div>

          <div className="footer__contact">
            <h3 className="footer__heading">Find Us</h3>
            <address className="footer__address">
              <p>Bisrate Gebriel</p>
              <p>Salvatore De Vita Complex</p>
            </address>
            <p className="footer__phone">
              <a href="tel:+251940797285">(+251) 9407 97285</a>
            </p>
            <p className="footer__phone">
              <a href="tel:+251912756557">(+251) 9127 56557</a>
            </p>
            <p className="footer__email">
              <a href="mailto:hello@readrink.com">hello@readrink.com</a>
            </p>
          </div>

          <div className="footer__hours">
            <h3 className="footer__heading">Hours</h3>
            <ul className="footer__hours-list">
              <li>Mon - Fri: 7am - 9pm</li>
              <li>Saturday: 8am - 10pm</li>
              <li>Sunday: 9am - 8pm</li>
            </ul>
          </div>

          <div className="footer__social">
            <h3 className="footer__heading">Connect</h3>
            <ul className="footer__social-links">
              <li>
                <a
                  href="#"
                  className="footer__social-link"
                  aria-label="Instagram"
                >
                  <InstagramLogo size={20} weight="regular" /> Instagram
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="footer__social-link"
                  aria-label="Facebook"
                >
                  <FacebookLogo size={20} weight="regular" /> Facebook
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="footer__social-link"
                  aria-label="X (Twitter)"
                >
                  <XLogo size={20} weight="regular" /> X
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">
            &copy; 2024 ReadRink. All rights reserved.
          </p>
          <button
            className="footer__back-to-top"
            onClick={scrollToTop}
            aria-label="Back to top"
          >
            <CaretUp size={20} weight="bold" />
          </button>
        </div>
      </div>
    </footer>
  );
}
