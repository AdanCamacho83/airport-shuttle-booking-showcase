# Emirates Express Website

A multi-page, responsive marketing and booking website for **Emirates Express**, focused on airport transportation services (private charter and airport bus transfers).

The project is built with **vanilla HTML, CSS, and JavaScript** and is designed to run directly in a browser without a build step.

---

## Project Description

This website provides:

- Service presentation pages (About, Services, Pricing, Timetable)
- Interactive booking form with real fare estimation logic
- FAQ system with direct question linking
- Legal pages (Terms, Privacy, Refund, Cookie)
- Shared responsive UI, dark/light theme support, and reusable components

The codebase follows a modular folder structure for maintainability while keeping deployment simple for shared hosting environments (such as XAMPP).

---

## Main Features

- **Responsive multi-page site**
- **Theme toggle** (light/dark) persisted with `localStorage`
- **Interactive booking estimator** with:
  - Service-type logic (Charter vs Bus)
  - Passenger pricing (adults/children)
  - Luggage and add-on pricing
  - Route-aware messaging
- **Timetable page** with visual schedule table by airport
- **FAQ rendering system** from JavaScript data + deep-link support
- **Reusable footer system** with legal links, contact cards, and quick links
- **Scroll reveal animations** via `IntersectionObserver`

---

## Project Structure (File Tree)

```text
emirates-express/
├── index.html
├── faqs.html
├── about-us.html
├── our-services.html
├── pricing.html
├── timetable.html
├── terms-and-conditions.html
├── privacy-policy.html
├── refund-policy.html
├── cookie-policy.html
├── README.md
└── assets/
    ├── css/
    │   ├── main.css
    │   ├── base/
    │   │   ├── reset.css
    │   │   ├── variables.css
    │   │   └── base.css
    │   ├── components/
    │   │   ├── header.css
    │   │   ├── nav.css
    │   │   ├── theme-toggle.css
    │   │   ├── section-title.css
    │   │   ├── cards.css
    │   │   ├── animations.css
    │   │   └── footer.css
    │   └── sections/
    │       ├── hero.css
    │       ├── booking.css
    │       ├── logistics.css
    │       ├── pickup.css
    │       ├── values.css
    │       ├── reviews.css
    │       ├── faqs-page.css
    │       ├── about-page.css
    │       ├── services-page.css
    │       ├── pricing-page.css
    │       ├── legal-page.css
    │       └── timetable-page.css
    ├── js/
    │   ├── main.js
    │   └── faqs.js
    └── images/
        ├── about-charter.svg
        ├── about-mission.svg
        ├── about-vehicles.svg
        ├── service-charter.svg
        ├── service-bus.svg
        ├── pricing-flights.svg
        ├── pricing-bus.svg
        ├── pricing-extras.svg
        ├── timetable-board.svg
        ├── team-amelia.svg
        ├── team-noah.svg
        ├── team-zoe.svg
        ├── value-customer.svg
        ├── value-excellence.svg
        └── value-integrity.svg
```

---

## Code Architecture

### 1) Presentation Layer (HTML)

- Each page is a standalone HTML document.
- Shared layout patterns:
  - Header + main navigation
  - Hero section
  - Page-specific content sections
  - Shared footer

### 2) Styling Layer (CSS)

- `assets/css/main.css` is the global entry point for shared/base styles.
- CSS is split into:
  - `base/` for foundation (reset, variables, base rules)
  - `components/` for reusable UI blocks
  - `sections/` for page/section-specific styling
- Some pages load an additional section stylesheet directly in `<head>` (e.g., legal/services/timetable pages).

### 3) Behavior Layer (JavaScript)

#### `assets/js/main.js`
Handles site-wide behavior:

- Mobile nav toggle
- Theme persistence (`ee-theme` key in `localStorage`)
- Booking form field visibility and validation
- Fare calculation engine
- Fare summary UI updates
- Reviews rendering
- Reveal-on-scroll animations

#### `assets/js/faqs.js`
Handles FAQ page behavior:

- FAQ data source and rendering
- Expand/collapse interactions
- URL-driven direct navigation to a specific FAQ item

---

## Technologies Used

- **HTML5**
- **CSS3** (custom properties, responsive layout, reusable component styles)
- **Vanilla JavaScript (ES6+)**
- **Font Awesome 6.5.2** (icons via CDN)
- **Google Fonts (Inter)**
- **SVG illustrations** for lightweight graphics

No frontend framework or bundler is required.

---

## Usage Flow

### Visitor flow

1. User lands on `index.html`
2. Reviews services and key value points
3. Opens booking form and receives live fare estimate
4. Navigates to dedicated pages:
   - `our-services.html`
   - `pricing.html`
   - `timetable.html`
   - `faqs.html`
5. Checks policies in legal pages

### Booking estimate flow (high-level)

1. Select service type (`charter` or `bus`)
2. Form reveals relevant route fields
3. Enter passengers, luggage, and extras
4. Fare summary updates in real time
5. Submit action validates required fields and date
6. Success message includes generated reference and estimated total

---

## Configuration Notes

### Theme storage

- Local storage key: `ee-theme`
- Values: `light` or `dark`

### Pricing data (in code)

`assets/js/main.js` contains static pricing maps:

- `CHARTER_PRICES`
- `BUS_PRICES`
- `CHECKED_LUGGAGE_PRICES`
- `EXTRA_PRICES`

To change fares, update these constants directly.

### Dates

Booking date minimum is set to current day dynamically in `main.js`.

---

## Installation / Local Setup

### Option A: XAMPP (recommended for this project)

1. Copy project folder to your web root:
   - `d:/xampp/htdocs/emirates-express`
2. Start Apache from XAMPP Control Panel.
3. Open in browser:
   - `http://localhost/emirates-express/`

### Option B: Open directly

Because this is a static site, pages can also be opened directly from the filesystem, but using a local server is recommended.

---

## Development Guide

- Edit HTML pages for content/layout updates.
- Add shared visual rules in `assets/css/components/`.
- Add page-specific styles in `assets/css/sections/`.
- Keep interactive logic in `assets/js/main.js` or `assets/js/faqs.js`.
- Prefer SVG assets for illustrations and icons when adding graphics.

### Suggested conventions

- Keep naming consistent with existing BEM-like class readability.
- Reuse existing CSS variables from `variables.css`.
- Maintain accessibility attributes (`aria-*`) in menus, buttons, and tables.

---

## Highlighted Implementation Details

- Dynamic form logic with conditional required fields
- Separation between pricing constants and UI rendering logic
- Reusable footer with legal and quick navigation sections
- FAQ deep-link behavior for direct navigation from URL hash/query
- Responsive table and card layouts for schedule and pricing pages

---

## Future Enhancements (Optional)

- Move pricing and timetable data to JSON for easier content management
- Add form submission backend/API integration
- Add automated tests for fare calculation logic
- Add i18n (English/Spanish toggle)
- Add CI checks for HTML/CSS validation and link integrity

---

## License

Internal project for Emirates Express website implementation.
