"use client";

import { useState, useEffect, useRef } from "react";
import { CaretLeft, CaretRight, Book, Heart } from "@phosphor-icons/react";
import styles from "./MenuBook.module.css";

interface MenuItem {
  name: string;
  price: string;
  note?: string;
}

interface MenuPage {
  id: string;
  title: string;
  category: string;
  description?: string;
  items: MenuItem[];
}

const menuPages: MenuPage[] = [
  {
    id: "hot-beverages-1",
    title: "Hot Beverages",
    category: "DRINKS",
    items: [
      { name: "Espresso Shot", price: "90" },
      { name: "Americano", price: "90" },
      { name: "Macchiato Single", price: "120" },
      { name: "Macchiato Double", price: "150" },
      { name: "Fasting Macchiato", price: "150" },
      { name: "Caramel Macchiato", price: "160" },
      { name: "Latte", price: "150" },
      { name: "Cappuccino", price: "180" },
      { name: "Hot Chocolate", price: "190" },
      { name: "Mocha", price: "160" },
    ],
  },
  {
    id: "hot-beverages-2",
    title: "Teas & More",
    category: "DRINKS",
    items: [
      { name: "Tea with Coffee", price: "100" },
      { name: "Special Tea", price: "150" },
      { name: "Cinnamon Tea", price: "65" },
      { name: "Milk", price: "110" },
      { name: "Mint Tea", price: "65" },
      { name: "Ginger Tea", price: "80" },
      { name: "Yemeni Tea", price: "150" },
      { name: "V60", price: "190 (3 cups)" },
      { name: "Jebena Buna", price: "150 (3 cups)" },
      { name: "Steam Buna", price: "50 (per cup)" },
    ],
  },
  {
    id: "iced-drinks",
    title: "Iced Drinks",
    category: "DRINKS",
    items: [
      { name: "Iced Coffee", price: "130" },
      { name: "Iced Latte", price: "190" },
      { name: "Iced Caramel Latte", price: "250" },
      { name: "Iced Cinnamon Latte", price: "220" },
      { name: "Fasting Iced Latte", price: "250" },
      { name: "Creamy Latte", price: "280" },
      { name: "Mint Latte", price: "220" },
      { name: "Iced Mocha", price: "240" },
      { name: "Spanish Latte", price: "250" },
      { name: "Shakarato", price: "200" },
    ],
  },
  {
    id: "fresh-juice",
    title: "Fresh Juice",
    category: "DRINKS",
    items: [
      { name: "Espresso Tonic", price: "250" },
      { name: "Hibiscus Tea", price: "200" },
      { name: "Readrink Special", price: "300" },
      { name: "Orange", price: "300" },
      { name: "Pineapple", price: "250" },
      { name: "Strawberry", price: "300" },
      { name: "Papaya", price: "250" },
      { name: "Avocado", price: "250" },
      { name: "Mango", price: "250" },
      { name: "Smoothie", price: "300" },
    ],
  },
  {
    id: "milkshakes-mojitos",
    title: "Milkshakes & Mojitos",
    category: "DRINKS",
    items: [
      { name: "Mixed Juice", price: "300" },
      { name: "Strawberry Milkshake", price: "280" },
      { name: "Banana Milkshake", price: "260" },
      { name: "Vanilla Milkshake", price: "300" },
      { name: "Oreo Milkshake", price: "320" },
      { name: "Strawberry Mojito", price: "200" },
      { name: "Cinnamon Mojito", price: "200" },
      { name: "Orange Mojito", price: "200" },
      { name: "Classic Mojito", price: "200" },
      { name: "Pineapple Mojito", price: "200" },
    ],
  },
  {
    id: "more-drinks",
    title: "More Drinks",
    category: "DRINKS",
    items: [
      { name: "Lemonade", price: "160" },
      { name: "Blueberry Mojito", price: "320" },
      { name: "Passion Fruit Mojito", price: "320" },
      { name: "Soft Drink", price: "70" },
      { name: "Ambo Water", price: "70" },
      { name: "1/2 Liter Water", price: "50" },
      { name: "1 Liter Water", price: "70" },
    ],
  },
  {
    id: "breakfast-1",
    title: "Breakfast",
    category: "DISHES",
    items: [
      { name: "Croissant Sandwich", price: "380" },
      { name: "Egg Sandwich", price: "250" },
      { name: "Scrambled Eggs", price: "280" },
      { name: "Pancake", price: "300" },
      { name: "Waffle", price: "300" },
      { name: "French Toast w/ Eggs", price: "324" },
      { name: "Avocado Sandwich", price: "300" },
      { name: "Chechebsa", price: "300" },
      { name: "Fasting Chechebsa", price: "250" },
      { name: "Ful", price: "300" },
    ],
  },
  {
    id: "breakfast-2",
    title: "More Breakfast",
    category: "DISHES",
    items: [
      { name: "Omlete", price: "250" },
      { name: "Chicken Omlete", price: "450" },
      { name: "Cheese Omlete", price: "350" },
      { name: "Granola", price: "500" },
      { name: "Tuna Sandwich", price: "500" },
      { name: "Chicken Wrap", price: "590" },
      { name: "Beef Wrap", price: "590" },
      { name: "Falafel Wrap", price: "400" },
      { name: "Club Sandwich", price: "620" },
    ],
  },
  {
    id: "mains",
    title: "Rice & Local",
    category: "DISHES",
    items: [
      { name: "Vegetable Rice Bowl", price: "350" },
      { name: "Chicken Curry", price: "660" },
      { name: "Potato Curry", price: "400" },
      { name: "Chicken Fried Rice", price: "550" },
      { name: "Beef Fried Rice", price: "550" },
      { name: "Readrink Combo", price: "1200", note: "Chicken, Tibs & Ayib" },
      { name: "Shiro", price: "250" },
      { name: "Shiro with Vegetables", price: "300" },
      { name: "Shiro with Salad", price: "300" },
    ],
  },
  {
    id: "salads-snacks",
    title: "Salads & Snacks",
    category: "DISHES",
    items: [
      { name: "Chicken Salad", price: "550" },
      { name: "Tuna Salad", price: "500" },
      { name: "Mixed Salad", price: "300" },
      { name: "Macaroni Salad", price: "400" },
      { name: "Fruit Punch", price: "300" },
      { name: "Chocolate Croissant", price: "190" },
      { name: "Croissant", price: "150" },
      { name: "English Cake", price: "150" },
      { name: "French Fries", price: "280" },
      { name: "Lentil Sambusa", price: "250" },
    ],
  },
  {
    id: "extras",
    title: "Extras",
    category: "DISHES",
    items: [
      { name: "Beef Sambusa", price: "300" },
      { name: "Chicken", price: "250" },
      { name: "Cheese", price: "100" },
      { name: "Avocado", price: "50" },
      { name: "Honey", price: "50" },
      { name: "Bread", price: "40" },
      { name: "Pita", price: "40" },
    ],
  },
];

export default function MenuBook() {
  const [currentPage, setCurrentPage] = useState(0);
  const [displayPage, setDisplayPage] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const [flipDirection, setFlipDirection] = useState<"next" | "prev" | null>(
    null
  );
  const [isOpen, setIsOpen] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const totalPages = menuPages.length;
  const isEndPage = currentPage === totalPages;

  const nextPage = () => {
    if (currentPage < totalPages && !isFlipping) {
      setIsFlipping(true);
      setFlipDirection("next");

      // Update display page at the midpoint of animation
      setTimeout(() => {
        setDisplayPage(Math.min(currentPage + 1, totalPages - 1));
      }, 250);

      setTimeout(() => {
        setCurrentPage((prev) => prev + 1);
        setIsFlipping(false);
        setFlipDirection(null);
      }, 500);
    }
  };

  const prevPage = () => {
    if (currentPage > 0 && !isFlipping) {
      setIsFlipping(true);
      setFlipDirection("prev");

      setTimeout(() => {
        setDisplayPage(Math.max(currentPage - 2, 0));
      }, 250);

      setTimeout(() => {
        setCurrentPage((prev) => prev - 1);
        setIsFlipping(false);
        setFlipDirection(null);
      }, 500);
    }
  };

  const openBook = () => {
    if (!isAnimating) {
      setIsAnimating(true);
      setIsOpen(true);
      setTimeout(() => setIsAnimating(false), 800);
    }
  };

  const closeBook = () => {
    if (!isAnimating) {
      setIsAnimating(true);
      setIsOpen(false);
      setTimeout(() => {
        setCurrentPage(0);
        setDisplayPage(0);
        setIsAnimating(false);
      }, 800);
    }
  };

  const goToPage = (index: number) => {
    if (!isFlipping && index !== currentPage && index <= totalPages) {
      setIsFlipping(true);
      setFlipDirection(index > currentPage ? "next" : "prev");

      setTimeout(() => {
        setDisplayPage(Math.min(index, totalPages - 1));
      }, 250);

      setTimeout(() => {
        setCurrentPage(index);
        setIsFlipping(false);
        setFlipDirection(null);
      }, 500);
    }
  };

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

  const currentMenu = menuPages[displayPage];
  const isDrinks = currentMenu?.category === "DRINKS";

  return (
    <section
      className={`section ${styles.menuSection}`}
      id="beverages"
      ref={sectionRef}
      aria-labelledby="menu-title"
    >
      <div className="container">
        <h2 className={`section__title ${styles.animate}`} id="menu-title">
          Our Menu
        </h2>
        <p className={`section__subtitle ${styles.animate}`}>
          Flip through our carefully crafted offerings
        </p>

        <div className={`${styles.bookWrapper} ${styles.animate}`}>
          {/* Book Cover */}
          <div
            className={`${styles.bookCover} ${isOpen ? styles.coverOpen : ""}`}
            onClick={!isOpen && !isAnimating ? openBook : undefined}
          >
            <div className={styles.coverInner}>
              <div className={styles.coverFront}>
                <div className={styles.coverDecor}></div>
                <h3 className={styles.coverTitle}>MENU</h3>
                <p className={styles.coverSubtitle}>ReadRink</p>
                <p className={styles.coverTagline}>Books & Coffee</p>
                <div className={styles.coverIcon}>
                  <Book size={48} weight="duotone" />
                </div>
                <p className={styles.coverHint}>Click to open</p>
              </div>
              <div className={styles.coverBack}></div>
            </div>
          </div>

          {/* Open Book */}
          <div
            className={`${styles.bookContainer} ${
              isOpen ? styles.bookVisible : ""
            }`}
          >
            <div className={styles.book}>
              {/* Left page - Category indicator */}
              <div className={styles.pageLeft}>
                <div className={styles.categoryIndicator}>
                  <span className={styles.categoryVertical}>
                    {isEndPage
                      ? "T H A N K S"
                      : isDrinks
                      ? "D R I N K S"
                      : "D I S H E S"}
                  </span>
                </div>
                <div className={styles.pageDecor}>
                  <div className={styles.decorLine}></div>
                </div>
                <div className={styles.pageNav}>
                  <span className={styles.pageNumber}>
                    {isEndPage ? "♥" : currentPage + 1}
                  </span>
                  <span className={styles.pageTotal}>
                    {isEndPage ? "" : `/ ${totalPages}`}
                  </span>
                </div>
              </div>

              {/* Right page with flip animation */}
              <div className={styles.pageRightContainer}>
                {/* The flipping page */}
                <div
                  className={`${styles.flipPage} ${
                    isFlipping && flipDirection === "next"
                      ? styles.flippingNext
                      : ""
                  } ${
                    isFlipping && flipDirection === "prev"
                      ? styles.flippingPrev
                      : ""
                  }`}
                >
                  <div className={styles.flipPageFront}></div>
                  <div className={styles.flipPageBack}></div>
                </div>

                {/* Content page */}
                <div className={styles.pageRight}>
                  {isEndPage ? (
                    <div className={styles.endPageContent}>
                      <div className={styles.endPageIcon}>
                        <Heart size={64} weight="duotone" />
                      </div>
                      <h3 className={styles.endPageTitle}>Thank You!</h3>
                      <p className={styles.endPageText}>
                        We hope you enjoy your visit at ReadRink.
                      </p>
                      <p className={styles.endPageSubtext}>
                        Where every cup tells a story.
                      </p>
                      <button
                        className={styles.closeBookBtn}
                        onClick={closeBook}
                      >
                        Close Menu
                      </button>
                    </div>
                  ) : (
                    <div className={styles.pageContent}>
                      <h3 className={styles.menuTitle}>{currentMenu.title}</h3>
                      {currentMenu.description && (
                        <p className={styles.menuDescription}>
                          {currentMenu.description}
                        </p>
                      )}
                      <div className={styles.menuItems}>
                        {currentMenu.items.map((item, index) => (
                          <div key={index} className={styles.menuItem}>
                            <div className={styles.itemInfo}>
                              <span className={styles.itemName}>
                                {item.name}
                              </span>
                              {item.note && (
                                <span className={styles.itemNote}>
                                  {item.note}
                                </span>
                              )}
                            </div>
                            <span className={styles.itemDots}></span>
                            <span className={styles.itemPrice}>
                              {item.price}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className={styles.navigation}>
              <button
                className={`${styles.navBtn} ${styles.navPrev}`}
                onClick={prevPage}
                disabled={currentPage === 0 || isFlipping}
                aria-label="Previous page"
              >
                <CaretLeft size={24} weight="bold" />
              </button>

              <div className={styles.pageIndicators}>
                {menuPages.map((page, index) => (
                  <button
                    key={page.id}
                    className={`${styles.indicator} ${
                      index === currentPage ? styles.active : ""
                    } ${
                      page.category === "DRINKS" ? styles.drinks : styles.dishes
                    }`}
                    onClick={() => goToPage(index)}
                    aria-label={`Go to ${page.title}`}
                  />
                ))}
                <button
                  className={`${styles.indicator} ${styles.endIndicator} ${
                    isEndPage ? styles.active : ""
                  }`}
                  onClick={() => goToPage(totalPages)}
                  aria-label="Go to end page"
                />
              </div>

              <button
                className={`${styles.navBtn} ${styles.navNext}`}
                onClick={nextPage}
                disabled={currentPage === totalPages || isFlipping}
                aria-label="Next page"
              >
                <CaretRight size={24} weight="bold" />
              </button>
            </div>

            {/* Category tabs */}
            <div className={styles.categoryTabs}>
              <button
                className={`${styles.categoryTab} ${
                  isDrinks && !isEndPage ? styles.active : ""
                }`}
                onClick={() => goToPage(0)}
              >
                Drinks
              </button>
              <button
                className={`${styles.categoryTab} ${
                  !isDrinks && !isEndPage ? styles.active : ""
                }`}
                onClick={() => goToPage(6)}
              >
                Dishes
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
