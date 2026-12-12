# Vedic Stones — Gemstone & Astrology E-Commerce Storefront

A responsive, frontend-focused e-commerce storefront for **Vedic Stones**, built with **React**, **React Router DOM**, **Tailwind CSS**, and **Vite**, designed with clean component architecture and optimized asset delivery.

---

## Tech Stack

- **React 19** — Modular functional components and hooks
- **React Router DOM v7** — Client-side routing (`/`, `/about`, `*`) with shared layout and cross-route hash scrolling
- **Tailwind CSS v3** — Utility-first styling with custom font, shadow, and animation tokens
- **Lucide React** — Lightweight UI iconography
- **Vite 8** — Fast development server and optimized Rollup production builds
- **Oxlint** — Zero-warning static linting

---

## Key Features

- **Responsive Storefront Layout**: Adapts cleanly across mobile, tablet, laptop, and desktop viewports.
- **Interactive Product Discovery**:
  - Live header search across products and categories with dropdown results and instant filtering.
  - Category filtering from Product Categories, Header dropdowns, and Footer links.
  - Best Seller product cards with interactive **View Details** modal (`ProductDetailsModal`).
  - Functional 5-dot carousel navigation on Best Sellers.
  - Persistent frontend **Wishlist** toggle and **Shopping Bag** preview modal with live header counters and toast feedback.
- **Astrology & Enquiries**:
  - Interactive **Zodiac Selector** in *Astrology Woven in Stone* with click-outside / Escape dismissal and consultation shortcut.
  - Accessible **Customer Login / Register** modal and **Trade & Astrological Enquiries** modal.
  - Interactive FAQ accordion.
- **Dedicated About Route (`/about`)**: Heritage narrative, consecration standards, milestones, and team overview.
- **Production Hardening**: React `ErrorBoundary`, WebP-optimized media assets, SEO metadata, custom SVG favicon, `robots.txt`, and `sitemap.xml`.

---

## Project Structure

```text
vedic-stones/
├── public/
│   ├── assets/                        # Optimized WebP, JPG, and PNG storefront assets
│   ├── favicon.svg                    # Vedic Stones geometric crystal favicon
│   ├── robots.txt                     # Search crawler rules
│   └── sitemap.xml                    # Route sitemap
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   ├── Badge.jsx
│   │   │   ├── Button.jsx
│   │   │   ├── Card.jsx
│   │   │   ├── CartWishlistModal.jsx  # Shopping Bag & Wishlist modal drawer
│   │   │   ├── ConsultationModal.jsx  # Trade & Astrological Enquiries modal
│   │   │   ├── ErrorBoundary.jsx      # Top-level React error boundary
│   │   │   ├── ProductDetailsModal.jsx
│   │   │   ├── ScrollToTop.jsx        # Route & cross-page hash scrolling
│   │   │   ├── SectionHeader.jsx
│   │   │   ├── SocialIcons.jsx        # Brand & social SVG icons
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
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

---

## Local Development

```bash
# Install dependencies
npm install

# Start Vite development server
npm run dev

# Run linter
npm run lint

# Build for production
npm run build

# Preview production build
npm run preview
```
