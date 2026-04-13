# Aura | Modern Luxury E-Commerce

A fully responsive, modern luxury e-commerce landing page built with vanilla HTML, CSS, and JavaScript. The project demonstrates best practices in frontend design, micro-interactions, responsive layout, and clean DOM manipulation without the need for heavy frameworks.

## Features

- **Responsive Product Grid**: Uses CSS Grid to adjust from 2 columns on mobile to 4 on desktop seamlessly.
- **Product Modal**: Interactive modal for detailed product viewing, featuring size and color variant selectors and quantity controls.
- **Shopping Cart Drawer**: Slide-in shopping cart with animated item count badges, item quantity adjustment controls, and real-time subtotal and tax calculation.
- **Theme Toggling**: Seamless switching between Light and Dark mode using pure CSS variables and smooth transitions. Remembers your preference!
- **State Persistence**: All cart items and theme selections are reliably saved across sessions using browser `localStorage`.
- **Instant Filtering**: Real-time search bar and category filtering logic implemented natively in JS.
- **Smooth Navigation**: Elegant scrolling behavior to dedicated page sections (Collections, About, Journal).

## Tech Stack

- **HTML5**: Semantic tags and accessible structuring.
- **CSS3**: Vanilla CSS with customized Custom Properties (CSS variables) for full structural control and rapid theming.
- **JavaScript (ES6+)**: Functional logic to handle state, render products, and power interactive elements without a virtual DOM overhead.
- **Lucide Icons**: Clean and lightweight SVG-based iconography loaded dynamically.
- **Google Fonts**: Utilizing 'Playfair Display' for elegant, trustworthy heading typography and 'Outfit' for highly readable body copy.

## Getting Started

Because this project is built entirely on standard Web APIs, no extensive setup or complex build tools are required. 

1. Clone or download this repository.
2. Open `index.html` directly in any modern browser, or spin up a local development server in the root of the project:
   ```bash
   # Python (if installed)
   python3 -m http.server 3000

   # Node.js / npx (if installed)
   npx serve -l 3000
   ```

## Folder Structure
- `index.html`: Main markup and layout.
- `style.css`: All styling, theme variables, and responsive layout instructions.
- `script.js`: State management, DOM events, and logic wiring.

Enjoy your development!
