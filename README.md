# Vedic Stones

A responsive gemstone and astrology e-commerce storefront built with **React**, **Tailwind CSS**, and **Vite**. Designed as a clean, component-driven frontend showcase featuring zodiac-guided product discovery, interactive modals, live search filtering, and optimized media assets.

![React](https://img.shields.io/badge/React-19-20232a?style=flat-square&logo=react&logoColor=61dafb)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-0f172a?style=flat-square&logo=tailwindcss&logoColor=38bdf8)
![Vite](https://img.shields.io/badge/Vite-8-1e1b4b?style=flat-square&logo=vite&logoColor=ffd62e)
![React Router](https://img.shields.io/badge/React_Router-7-1f2937?style=flat-square&logo=reactrouter&logoColor=ca4245)
![Oxlint](https://img.shields.io/badge/Oxlint-0_Warnings-14532d?style=flat-square)

---

## Preview

![Vedic Stones Homepage Hero](docs/screenshots/homepage-hero.png)

---

## Project Overview

**Vedic Stones** is a frontend storefront tailored for natural, astrology-aligned gemstones, bracelets, lockets, anklets, and wellness crystals. The application prioritizes clean visual hierarchy, responsive grid composition across desktop, tablet, and mobile viewports, accessible interactive dialogs, and fast static asset delivery without external backend dependencies.

---

## Key Features & Functionality

- **Live Header Search & Category Filtering** — Search across products and categories from a live dropdown in the header, filter Best Sellers by category from Product Categories, navigation dropdowns, or footer links, and clear active filters with one click.
- **Interactive Best Sellers & Carousel** — Browse featured products with 5-dot slide cycling, wishlist toggles on every product card, and a **View Details** modal (`ProductDetailsModal`) displaying highlights, pricing, wishlist actions, and **Add to Bag**.
- **Shopping Bag & Wishlist Modals** — Header counters track saved wishlist items and bag quantities, opening `CartWishlistModal` for quick review, item removal, or moving saved items into the bag with live toast feedback.
- **Astrology & Zodiac Alignment** — Select a Zodiac sign (Rashi) directly in *Astrology Woven in Stone*, with click-outside / Escape dismissal and a direct shortcut to schedule a consultation.
- **Customer & Trade Modals** — Accessible **Customer Login / Register** (`LoginCard`) and **Trade & Astrological Enquiries** (`ConsultationModal`) dialogs with `role="dialog"`, `aria-modal`, and keyboard Escape closing.
- **Interactive FAQ Accordion & Multi-Route Navigation** — Expandable FAQ items on the home page plus a dedicated `/about` heritage route and `*` 404 fallback wrapped in a top-level React `ErrorBoundary` with automatic cross-route hash scrolling (`ScrollToTop`).
- **SEO & Asset Optimization** — WebP-converted media assets, Open Graph and Twitter Card metadata, custom SVG favicon, `robots.txt`, and `sitemap.xml`.

---

## Technologies Used

| Category | Packages / Tools |
| :--- | :--- |
| **UI Library** | React `19.3.1`, React DOM `19.3.1` |
| **Routing** | React Router DOM `7.18.5` |
| **Styling** | Tailwind CSS `3.4.19`, PostCSS `8.5.33`, Autoprefixer `10.6.2` |
| **Icons** | Lucide React `1.75.0` & custom SVG icons |
| **Build Tooling** | Vite `8.3.8`, `@vitejs/plugin-react` `6.3.0` |
| **Linting** | Oxlint `1.94.0` |

---

## Screenshots

### Product Categories & Insights Showcase
![Product Categories and Insights Showcase](docs/screenshots/product-categories.png)

### Best Seller Products
![Best Seller Products](docs/screenshots/best-seller-products.png)

### Customer Experience
![Customer Experience](docs/screenshots/customer-experience.png)

### Astrology Woven in Stone & FAQs
![Astrology Woven in Stone and FAQs](docs/screenshots/astrology-faq.png)

<details>
<summary>View Full-Page Desktop Capture</summary>

![Vedic Stones Full Page Preview](docs/screenshots/full-page-preview.png)

</details>

---

## Project Structure

```text
vedic-stones/
├── docs/
│   └── screenshots/                   # Genuine desktop captures of the running app
├── public/
│   ├── assets/                        # Optimized WebP, JPG, and PNG storefront images
│   ├── favicon.svg                    # Vedic Stones geometric crystal favicon
│   ├── robots.txt                     # Search crawler directives
│   └── sitemap.xml                    # Route sitemap
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   ├── Badge.jsx
│   │   │   ├── Button.jsx
│   │   │   ├── Card.jsx
│   │   │   ├── CartWishlistModal.jsx  # Shopping Bag & Wishlist modal
│   │   │   ├── ConsultationModal.jsx  # Trade & Astrological Enquiries modal
│   │   │   ├── ErrorBoundary.jsx      # Top-level React error boundary
│   │   │   ├── ProductDetailsModal.jsx
│   │   │   ├── ScrollToTop.jsx        # Route & cross-page hash scrolling
│   │   │   ├── SectionHeader.jsx
│   │   │   ├── SocialIcons.jsx
│   │   │   └── VedicLogo.jsx
│   │   ├── layout/
│   │   │   ├── Footer.jsx
│   │   │   ├── Header.jsx
│   │   │   └── MainLayout.jsx         # Shared state, modals, and toast feedback
│   │   └── sections/
│   │       ├── AboutSection.jsx       # Astrology Woven in Stone + Zodiac picker
│   │       ├── BestSellerProducts.jsx
│   │       ├── CustomerExperience.jsx
│   │       ├── FAQSection.jsx
│   │       ├── HeroSection.jsx
│   │       ├── LoginCard.jsx
│   │       ├── ProductCategories.jsx
│   │       ├── ServicesSection.jsx
│   │       └── WholesaleSection.jsx
│   ├── data/
│   │   ├── categoriesData.js
│   │   ├── faqData.js
│   │   ├── navigationData.js
│   │   ├── productsData.js
│   │   └── servicesData.js
│   ├── hooks/
│   │   └── useDocumentTitle.js
│   ├── pages/
│   │   ├── AboutPage.jsx
│   │   ├── HomePage.jsx
│   │   └── NotFoundPage.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── .oxlintrc.json
├── index.html
├── package-lock.json
├── package.json
├── postcss.config.js
├── README.md
├── tailwind.config.js
└── vite.config.js
```

---

## Installation & Local Development

### Prerequisites
- **Node.js** (v18 or newer recommended)
- **npm**

### Setup

```bash
# 1. Clone the repository
git clone https://github.com/sapkalaaditya/vedic-stones.git

# 2. Navigate to the project directory
cd vedic-stones

# 3. Install dependencies
npm install

# 4. Start the local development server
npm run dev
```

Once started, open the local URL printed by Vite (by default `http://localhost:5173`).

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite development server with Hot Module Replacement (HMR). |
| `npm run build` | Bundles the production assets into the `dist/` directory. |
| `npm run lint` | Runs `oxlint` across the codebase for static analysis and React hook checks. |
| `npm run preview` | Serves the built `dist/` bundle locally to verify production output. |

---

## Deployment Notes

This repository contains the frontend source code and is not currently hosted on a live production domain. When deploying `dist/` to a static host (such as Vercel, Netlify, or Cloudflare Pages), configure a single-page application (SPA) fallback rewrite so direct visits to client-side routes such as `/about` resolve to `/index.html`.

---

## Future Improvements

- Connect product catalog, wishlist, and bag state to a backend API or headless CMS.
- Persist shopping bag and wishlist items in `localStorage` across browser reloads.
- Add dedicated category archive pages and multi-item pagination in Best Sellers.
- Add automated component and end-to-end UI tests (Vitest / Playwright).

---

## Author

**sapkalaaditya**  
GitHub: [https://github.com/sapkalaaditya](https://github.com/sapkalaaditya)
