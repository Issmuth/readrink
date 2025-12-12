/**
 * ReadRink Landing Page - Main JavaScript
 */

(function () {
    'use strict';

    // DOM Elements
    const header = document.getElementById('header');
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navOverlay = document.getElementById('nav-overlay');
    const navLinks = document.querySelectorAll('.nav__link');
    const backToTop = document.getElementById('back-to-top');
    const sections = document.querySelectorAll('section[id]');

    // Sample Data - Beverages with "spell" details (ingredients and mood)
    const hotDrinks = [
        {
            name: 'Velvet Latte',
            description: 'Smooth espresso with steamed milk and a hint of vanilla',
            ingredients: 'Espresso, Oat Milk, Vanilla',
            mood: 'Comfort & Warmth'
        },
        {
            name: 'Spiced Chai',
            description: 'Aromatic blend of black tea and warming spices',
            ingredients: 'Black Tea, Cinnamon, Cardamom, Ginger',
            mood: 'Cozy & Invigorating'
        },
        {
            name: 'Mocha Dream',
            description: 'Rich chocolate meets bold espresso',
            ingredients: 'Espresso, Dark Chocolate, Steamed Milk',
            mood: 'Indulgent & Energizing'
        },
        {
            name: 'Herbal Calm',
            description: 'Soothing chamomile and lavender infusion',
            ingredients: 'Chamomile, Lavender, Honey',
            mood: 'Peaceful & Relaxing'
        }
    ];

    const coldDrinks = [
        {
            name: 'Mint Mojito',
            description: 'Fresh mint, lime, and sparkling refreshment',
            ingredients: 'Fresh Mint, Lime, Sparkling Water',
            mood: 'Refreshing & Uplifting'
        },
        {
            name: 'Berry Bliss',
            description: 'Mixed berries blended to perfection',
            ingredients: 'Strawberry, Blueberry, Raspberry, Yogurt',
            mood: 'Sweet & Joyful'
        },
        {
            name: 'Cold Brew',
            description: 'Smooth, slow-steeped coffee over ice',
            ingredients: 'Cold-Steeped Coffee, Ice',
            mood: 'Bold & Focused'
        },
        {
            name: 'Citrus Splash',
            description: 'Orange, lemon, and a touch of honey',
            ingredients: 'Orange, Lemon, Honey, Sparkling Water',
            mood: 'Bright & Energetic'
        }
    ];

    const foodItems = [
        {
            title: 'Artisan Sandwiches',
            description: 'Fresh-baked bread with premium fillings',
            icon: '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" fill="currentColor" viewBox="0 0 256 256"><path d="M128,80a48,48,0,0,1,48,48v8H80v-8A48,48,0,0,1,128,80Z" opacity="0.2"/><path d="M176,128v8a8,8,0,0,1-8,8H88a8,8,0,0,1-8-8v-8a48,48,0,0,1,96,0Zm64,48a32,32,0,0,1-32,32H48a32,32,0,0,1,0-64H208A32,32,0,0,1,240,176Zm-16,0a16,16,0,0,0-16-16H48a16,16,0,0,0,0,32H208A16,16,0,0,0,224,176Z"/></svg>',
            highlight: 'House-baked daily'
        },
        {
            title: 'Garden Salads',
            description: 'Crisp greens with house-made dressings',
            icon: '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" fill="currentColor" viewBox="0 0 256 256"><path d="M224,144c0,48-48,72-96,72s-96-24-96-72c0-32,24-56,56-56a55.9,55.9,0,0,1,40,16.8A55.9,55.9,0,0,1,168,88C200,88,224,112,224,144Z" opacity="0.2"/><path d="M232,144c0,52.94-52.07,80-104,80S24,196.94,24,144c0-35.29,26.91-63.23,61.4-63.95A63.85,63.85,0,0,1,128,56a63.85,63.85,0,0,1,42.6,24.05C205.09,80.77,232,108.71,232,144Z"/></svg>',
            highlight: 'Farm-fresh produce'
        },
        {
            title: 'Pastry Selection',
            description: 'Freshly baked croissants and muffins',
            icon: '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" fill="currentColor" viewBox="0 0 256 256"><path d="M232,128c0,56-56,80-104,80S24,184,24,128c0-40,32-72,72-72a71.5,71.5,0,0,1,32,7.5A71.5,71.5,0,0,1,160,56C200,56,232,88,232,128Z" opacity="0.2"/><path d="M240,128c0,60.94-60.07,88-112,88S16,188.94,16,128c0-44.18,35.82-80,80-80a79.6,79.6,0,0,1,32,6.69A79.6,79.6,0,0,1,160,48C204.18,48,240,83.82,240,128Z"/></svg>',
            highlight: 'Baked every morning'
        },
        {
            title: 'Soup of the Day',
            description: 'Hearty, homemade comfort in a bowl',
            icon: '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" fill="currentColor" viewBox="0 0 256 256"><path d="M224,112v8a88,88,0,0,1-176,0v-8Z" opacity="0.2"/><path d="M232,104H24a8,8,0,0,0-8,8v8a96.11,96.11,0,0,0,88,95.66V232a8,8,0,0,0,16,0V215.66A96.11,96.11,0,0,0,208,120v-8A8,8,0,0,0,232,104Zm-24,16a80,80,0,0,1-160,0Z"/></svg>',
            highlight: 'Seasonal recipes'
        }
    ];

    const books = [
        { color: 'book--1', genre: 'Fiction', height: 'tall' },
        { color: 'book--2', genre: 'Nature', height: 'medium' },
        { color: 'book--3', genre: 'Poetry', height: 'short' },
        { color: 'book--4', genre: 'History', height: 'tall' },
        { color: 'book--5', genre: 'Wellness', height: 'medium' },
        { color: 'book--1', genre: 'Mystery', height: 'short' },
        { color: 'book--3', genre: 'Travel', height: 'medium' },
        { color: 'book--2', genre: 'Cooking', height: 'tall' }
    ];

    // Initialize
    function init() {
        renderBeverages();
        renderFood();
        renderBooks();
        setupNavigation();
        setupSmoothScrollLinks();
        setupScrollEffects();
        setupIntersectionObserver();
    }


    // Render Beverages with "spell" details
    function renderBeverages() {
        const hotContainer = document.getElementById('hot-drinks');
        const coldContainer = document.getElementById('cold-drinks');

        const createDrinkCard = (drink) => `
            <div class="beverage-card" tabindex="0" role="article" aria-label="${drink.name}">
                <h4 class="beverage-card__name">${drink.name}</h4>
                <p class="beverage-card__description">${drink.description}</p>
                <div class="beverage-card__spell" aria-hidden="true">
                    <span class="beverage-card__ingredients"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 256 256"><path d="M208,144a80,80,0,1,1-80-80A80,80,0,0,1,208,144Z" opacity="0.2"/><path d="M128,56a88,88,0,1,0,88,88A88.1,88.1,0,0,0,128,56Zm0,160a72,72,0,1,1,72-72A72.08,72.08,0,0,1,128,216ZM176,24H80a8,8,0,0,0,0,16h96a8,8,0,0,0,0-16Z"/></svg> ${drink.ingredients}</span>
                    <span class="beverage-card__mood"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 256 256"><path d="M187.14,216H68.86L26.46,130.46a8,8,0,0,1,1.87-9.21L128,32l99.67,89.25a8,8,0,0,1,1.87,9.21Z" opacity="0.2"/><path d="M234.29,114.85l-99.67-89.25a8,8,0,0,0-13.24,0L21.71,114.85a16,16,0,0,0-3.74,18.42l42.4,85.54A16,16,0,0,0,74.7,228H181.3a16,16,0,0,0,14.33-8.85l42.4-85.88A16,16,0,0,0,234.29,114.85ZM181.3,212H74.7L32.3,126.46,128,48l95.7,78.46Z"/></svg> ${drink.mood}</span>
                </div>
            </div>
        `;

        if (hotContainer) {
            hotContainer.innerHTML = hotDrinks.map(createDrinkCard).join('');
        }

        if (coldContainer) {
            coldContainer.innerHTML = coldDrinks.map(createDrinkCard).join('');
        }
    }

    // Render Food Items
    function renderFood() {
        const foodContainer = document.getElementById('food-items');

        if (foodContainer) {
            foodContainer.innerHTML = foodItems.map(item => `
                <article class="food-card" tabindex="0">
                    <div class="food-card__image" role="img" aria-label="${item.title}">
                        <span class="food-card__icon" aria-hidden="true">${item.icon}</span>
                    </div>
                    <div class="food-card__content">
                        <h3 class="food-card__title">${item.title}</h3>
                        <p class="food-card__description">${item.description}</p>
                        <span class="food-card__highlight">${item.highlight}</span>
                    </div>
                </article>
            `).join('');
        }
    }

    // Render Books
    function renderBooks() {
        const bookShelf = document.getElementById('book-shelf');

        if (bookShelf) {
            bookShelf.innerHTML = books.map((book, index) => `
                <div class="book ${book.color} book--${book.height}" 
                     tabindex="0" 
                     role="button" 
                     aria-label="${book.genre} book" 
                     title="${book.genre}"
                     style="--book-index: ${index}">
                    <span class="book__spine">${book.genre}</span>
                    <span class="book__genre-tag">${book.genre}</span>
                </div>
            `).join('');
        }
    }

    // Navigation Setup
    function setupNavigation() {
        // Mobile menu toggle
        if (navToggle && navMenu) {
            navToggle.addEventListener('click', toggleMobileMenu);

            // Close menu when clicking overlay
            if (navOverlay) {
                navOverlay.addEventListener('click', closeMobileMenu);
            }

            // Close menu when clicking a link
            navLinks.forEach(link => {
                link.addEventListener('click', closeMobileMenu);
            });

            // Close menu on escape key
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && navMenu.classList.contains('open')) {
                    closeMobileMenu();
                    navToggle.focus();
                }
            });
        }

        // Smooth scroll for navigation links
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href').substring(1);
                scrollToSection(targetId);
            });
        });

        // Back to top button
        if (backToTop) {
            backToTop.addEventListener('click', () => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        }
    }

    // Toggle mobile menu
    function toggleMobileMenu() {
        const isOpen = navMenu.classList.toggle('open');
        navToggle.classList.toggle('active');
        navToggle.setAttribute('aria-expanded', isOpen);

        if (navOverlay) {
            navOverlay.classList.toggle('active', isOpen);
            navOverlay.setAttribute('aria-hidden', !isOpen);
        }

        // Prevent body scroll when menu is open
        document.body.style.overflow = isOpen ? 'hidden' : '';
    }

    // Close mobile menu
    function closeMobileMenu() {
        navMenu.classList.remove('open');
        navToggle.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');

        if (navOverlay) {
            navOverlay.classList.remove('active');
            navOverlay.setAttribute('aria-hidden', 'true');
        }

        document.body.style.overflow = '';
    }

    // Scroll to section with smooth behavior and header offset
    function scrollToSection(sectionId) {
        const section = document.getElementById(sectionId);
        if (section) {
            const headerHeight = header ? header.offsetHeight : 0;
            const targetPosition = section.offsetTop - headerHeight;

            // Use native smooth scroll if supported, fallback for older browsers
            if ('scrollBehavior' in document.documentElement.style) {
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            } else {
                // Fallback: simple scroll without animation
                window.scrollTo(0, targetPosition);
            }
        }
    }

    // Setup smooth scroll for all anchor links on the page
    function setupSmoothScrollLinks() {
        // Handle all internal anchor links (including CTA buttons)
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                const href = anchor.getAttribute('href');
                if (href && href.length > 1) {
                    e.preventDefault();
                    const targetId = href.substring(1);
                    scrollToSection(targetId);

                    // Close mobile menu if open
                    if (navMenu && navMenu.classList.contains('open')) {
                        closeMobileMenu();
                    }
                }
            });
        });
    }


    // Scroll Effects
    function setupScrollEffects() {
        let lastScroll = 0;
        let ticking = false;

        // Get parallax elements
        const heroSection = document.getElementById('hero');
        const heroContent = heroSection ? heroSection.querySelector('.hero__content') : null;
        const heroDecorations = heroSection ? heroSection.querySelector('.hero__decorations') : null;
        const parallaxElements = document.querySelectorAll('[data-parallax-speed]');

        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;

            // Header background on scroll
            if (header) {
                if (currentScroll > 50) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }
            }

            // Parallax effect - use requestAnimationFrame for smooth performance
            if (!ticking && heroSection) {
                window.requestAnimationFrame(() => {
                    applyParallax(currentScroll);
                    ticking = false;
                });
                ticking = true;
            }

            lastScroll = currentScroll;
        }, { passive: true });

        // Apply parallax transformations
        function applyParallax(scrollY) {
            // Only apply parallax when hero is in view
            const heroHeight = heroSection ? heroSection.offsetHeight : window.innerHeight;
            if (scrollY > heroHeight) return;

            // Parallax for hero content (moves up slower)
            if (heroContent) {
                const contentSpeed = 0.3;
                const contentOffset = scrollY * contentSpeed;
                heroContent.style.transform = `translateY(${contentOffset}px)`;
            }

            // Parallax for decorative elements
            parallaxElements.forEach(element => {
                const speed = parseFloat(element.dataset.parallaxSpeed) || 0.2;
                const offset = scrollY * speed;

                // Preserve existing rotation if it's a leaf or page
                const isLeaf = element.classList.contains('hero__leaf');
                const isPage = element.classList.contains('hero__page');

                if (isLeaf || isPage) {
                    // Get the CSS variable for rotation
                    const computedStyle = getComputedStyle(element);
                    const rotation = computedStyle.getPropertyValue('--leaf-rotation') ||
                        computedStyle.getPropertyValue('--page-rotation') || '0deg';
                    element.style.transform = `translateY(${offset}px) rotate(${rotation})`;
                } else {
                    element.style.transform = `translateY(${offset}px)`;
                }
            });

            // Fade out hero content as user scrolls
            if (heroContent) {
                const fadeStart = 100;
                const fadeEnd = heroHeight * 0.5;
                const opacity = Math.max(0, 1 - (scrollY - fadeStart) / (fadeEnd - fadeStart));
                heroContent.style.opacity = scrollY < fadeStart ? 1 : opacity;
            }
        }
    }

    // Track currently visible sections for scroll spy
    let visibleSections = new Map();

    // Intersection Observer for scroll animations and active nav
    function setupIntersectionObserver() {
        // Scroll spy for navigation using Intersection Observer
        const navObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                const id = entry.target.getAttribute('id');

                if (entry.isIntersecting) {
                    // Track visible sections with their intersection ratio
                    visibleSections.set(id, entry.intersectionRatio);
                } else {
                    // Remove from visible sections when not intersecting
                    visibleSections.delete(id);
                }
            });

            // Determine which section should be active
            updateActiveNavFromVisibleSections();
        }, {
            // Observe when section enters the middle portion of viewport
            rootMargin: '-10% 0px -40% 0px',
            threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5]
        });

        sections.forEach(section => {
            navObserver.observe(section);
        });

        // Also observe the footer for contact section
        const footer = document.getElementById('contact');
        if (footer) {
            navObserver.observe(footer);
        }

        // Animation observer for scroll-triggered animations
        const animateElements = document.querySelectorAll('.animate-on-scroll, .stagger-children');

        const animationObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, {
            rootMargin: '0px 0px -10% 0px',
            threshold: 0.1
        });

        animateElements.forEach(el => {
            animationObserver.observe(el);
        });
    }

    // Update active nav based on visible sections
    function updateActiveNavFromVisibleSections() {
        // If no sections visible, clear active state
        if (visibleSections.size === 0) {
            clearActiveNav();
            return;
        }

        // Find the section with highest visibility that has a nav link
        let activeSection = null;
        let highestRatio = 0;

        // Priority order for sections (top to bottom)
        const sectionOrder = ['hero', 'beverages', 'food', 'nook', 'bookstore', 'healthbox', 'contact'];

        // Find first visible section in order (for better UX when scrolling)
        for (const sectionId of sectionOrder) {
            if (visibleSections.has(sectionId)) {
                const ratio = visibleSections.get(sectionId);
                if (ratio > highestRatio || activeSection === null) {
                    highestRatio = ratio;
                    activeSection = sectionId;
                }
            }
        }

        updateActiveNav(activeSection);
    }

    // Clear all active states from nav
    function clearActiveNav() {
        navLinks.forEach(link => {
            link.classList.remove('active');
        });
    }

    // Update active navigation link
    function updateActiveNav(sectionId) {
        // Clear all active states first
        clearActiveNav();

        // Don't highlight anything for hero section
        if (!sectionId || sectionId === 'hero') {
            return;
        }

        // Find and activate the matching nav link
        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href === `#${sectionId}`) {
                link.classList.add('active');
            }
        });
    }

    // Image error handling
    function handleImageError(img) {
        img.src = 'assets/images/placeholder.svg';
        img.alt = 'Image unavailable';
    }

    // Expose for global use if needed
    window.ReadRink = {
        scrollToSection,
        handleImageError
    };

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
