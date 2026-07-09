# SALAL WHEAT FLOUR - Corporate Website

A modern, premium, fully responsive corporate website for SALAL WHEAT FLOUR, a Nigerian flour and wheat bran manufacturing company.

Built with **HTML5, CSS3, and vanilla JavaScript** — no frameworks, no libraries.

## Features

- Fully responsive (mobile, tablet, laptop, desktop)
- Sticky navigation with scroll effects
- Scroll-triggered reveal animations (Intersection Observer API)
- Interactive mobile hamburger menu
- Back-to-top button
- Contact form with frontend validation
- Counter animation
- Button ripple effects
- Smooth scrolling
- Semantic HTML5 for accessibility
- Clean, maintainable codebase

## Project Structure

```
project/
├── index.html              # Home page
├── products.html           # Products & Services page
├── contact.html            # Contact page
├── css/
│   ├── style.css           # Main stylesheet
│   ├── animations.css      # Animation definitions
│   └── responsive.css      # Responsive breakpoints
├── js/
│   └── script.js           # JavaScript functionality
├── images/
│   ├── logo.png            # Company logo placeholder
│   ├── hero/               # Hero section images
│   ├── products/           # Product images
│   ├── gallery/            # Gallery images
│   └── factory/            # Factory/warehouse images
└── README.md
```

## Customization Guide

### Replacing Images

Search for comments containing `Replace with actual company image` in the HTML files. These mark every location where you should substitute placeholder images with your real company photos.

Key image locations:

| Location | Description | Suggested Image |
|---|---|---|
| `index.html` - Hero section | Background image | Factory or wheat field aerial photo |
| `index.html` - About section | About image | Factory interior or team photo |
| `products.html` - Product cards | Product images | Wheat flour bags, wheat bran bags |
| `images/logo.png` | Company logo | Your official logo |

### Google Maps

In `contact.html`, search for the comment block labeled `GOOGLE MAPS EMBED PLACEHOLDER`. Replace the iframe `src` with your actual Google Maps embed URL.

### Colors

Edit CSS custom properties in `css/style.css` under the `:root` selector:

```css
--primary: #0B2E8A;
--secondary: #42A5F5;
--accent: #8D4E2F;
```

### Fonts

The site uses Google Fonts Poppins. To change, update the Google Fonts link in each HTML file and the `--font-primary` variable in `css/style.css`.

## Browser Support

- Google Chrome (latest)
- Mozilla Firefox (latest)
- Safari (latest)
- Microsoft Edge (latest)

## License

All rights reserved. &copy; 2026 SALAL WHEAT FLOUR.
