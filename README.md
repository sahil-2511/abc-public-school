# ABC Public School - Website

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?logo=bootstrap&logoColor=white)

A modern, responsive, premium school website for **ABC Public School**, Jamshedpur, Jharkhand, India.

---

## 🎯 Features

- ✅ **8 Complete Pages** — Home, About, Academics, Admissions, Faculty, Gallery, News & Events, Contact
- ✅ **Responsive Design** — Fully responsive for desktop, tablet, and mobile
- ✅ **Dark Mode** — Toggle dark/light theme with localStorage persistence
- ✅ **Smooth Animations** — AOS (Animate on Scroll) + CSS animations
- ✅ **Image Slider** — Auto-rotating hero image carousel
- ✅ **Animated Counters** — IntersectionObserver-powered number animations
- ✅ **Gallery Lightbox** — Full-screen image viewer with keyboard navigation
- ✅ **Gallery Filters** — Category-based image filtering
- ✅ **Form Validation** — HTML5 + JS validation with success feedback
- ✅ **Sticky Navbar** — Transparent-to-solid on scroll
- ✅ **Scroll to Top** — Smooth scroll-to-top button
- ✅ **Glassmorphism Cards** — Modern frosted-glass UI elements
- ✅ **Lazy Loading** — IntersectionObserver-based image lazy loading
- ✅ **SEO Optimized** — Meta tags, Open Graph, sitemap.xml, robots.txt
- ✅ **Accessibility** — ARIA labels, semantic HTML, proper heading hierarchy
- ✅ **Google Maps** — Embedded school location map
- ✅ **Print Styles** — Clean print output

---

## 🛠 Technology Stack

| Technology | Version | Purpose |
|---|---|---|
| HTML5 | — | Structure & Semantics |
| CSS3 | — | Styling & Animations |
| JavaScript | ES6+ | Interactivity & Logic |
| Bootstrap | 5.3.3 | Responsive Grid & Components |
| Animate.css | 4.1.1 | CSS Animations |
| AOS | 2.3.1 | Scroll Animations |
| Font Awesome | 6.5.1 | Icons |
| Google Fonts | Poppins | Typography |

---

## 📁 Project Structure

```
School/
├── index.html              # Home page
├── about.html              # About Us page
├── academics.html          # Academics page
├── admissions.html         # Admissions page
├── faculty.html            # Faculty page
├── gallery.html            # Gallery page
├── news-events.html        # News & Events page
├── contact.html            # Contact page
├── css/
│   └── style.css           # Main stylesheet (design system)
├── js/
│   └── main.js             # Main JavaScript
├── robots.txt              # Search engine directives
├── sitemap.xml             # XML sitemap
└── README.md               # This file
```

---

## 🎨 Design System

### Color Palette

| Color | Hex | Usage |
|---|---|---|
| Primary Blue | `#1B4F8A` | Headers, buttons, accents |
| Primary Light | `#2A6FC0` | Hover states, gradients |
| Primary Dark | `#0F3460` | Dark backgrounds |
| Gold | `#C9982E` | Highlights, badges, CTAs |
| Gold Light | `#E0B94E` | Hover accents |
| Off White | `#F8F9FC` | Section backgrounds |
| Dark | `#1A202C` | Text, dark theme |

### Typography

- **Font**: Poppins (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700, 800

---

## 🚀 Getting Started

### Prerequisites

No build tools required! This is a pure HTML/CSS/JS project.

### Running Locally

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/abc-public-school.git
   cd abc-public-school
   ```

2. **Open in browser**
   - Simply open `index.html` in your browser
   - Or use a local server:
     ```bash
     # Using Python
     python -m http.server 8000

     # Using Node.js
     npx serve .

     # Using VS Code
     # Install "Live Server" extension → Right-click index.html → Open with Live Server
     ```

3. **Visit** `http://localhost:8000`

---

## 🌐 Deployment

### GitHub Pages

1. Push this project to a GitHub repository.
2. Open **Settings → Pages**.
3. Set **Source** to **GitHub Actions**.
4. Push to the `main` branch to trigger the deploy workflow.
5. Your site will be published at `https://your-username.github.io/your-repo-name/`.

This repository includes a GitHub Actions workflow that deploys the static site from the repository root, so no build step is required.

### Netlify

1. Go to [netlify.com](https://netlify.com) and sign in
2. Click **"Add new site" → "Import an existing project"**
3. Connect your GitHub repository
4. **Build command**: *(leave empty)*
5. **Publish directory**: `.`
6. Click **Deploy**

### Vercel

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click **"New Project"**
3. Import your GitHub repository
4. **Framework Preset**: Other
5. **Output Directory**: `.`
6. Click **Deploy**

---

## ⚡ Performance Optimization

- **CDN Resources**: All libraries loaded via CDN with HTTP/2 multiplexing
- **Lazy Loading**: Images load only when visible in viewport
- **Minimal JavaScript**: No heavy frameworks, vanilla JS only
- **CSS Variables**: Efficient theming with CSS custom properties
- **Optimized Animations**: `will-change` and `transform` for GPU acceleration
- **Preloader**: Smooth loading experience while assets download
- **Font Display**: `swap` for faster text rendering

---

## ♿ Accessibility

- Semantic HTML5 elements (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`)
- ARIA labels on interactive elements
- Proper heading hierarchy (single `<h1>` per page)
- Keyboard navigable lightbox
- Color contrast compliance
- Alt text on all images
- Focus indicators on interactive elements
- `prefers-reduced-motion` support via AOS disable on mobile

---

## 🌍 Browser Compatibility

| Browser | Support |
|---|---|
| Chrome | ✅ 90+ |
| Firefox | ✅ 90+ |
| Safari | ✅ 14+ |
| Edge | ✅ 90+ |
| Opera | ✅ 76+ |
| iOS Safari | ✅ 14+ |
| Chrome Android | ✅ 90+ |

---

## 📄 License

This project is licensed under the MIT License.

---

## 👨‍💻 Credits

- **Images**: [Unsplash](https://unsplash.com) (royalty-free)
- **Icons**: [Font Awesome](https://fontawesome.com)
- **Fonts**: [Google Fonts - Poppins](https://fonts.google.com/specimen/Poppins)
- **CSS Framework**: [Bootstrap 5](https://getbootstrap.com)
- **Animations**: [AOS](https://michalsnik.github.io/aos/), [Animate.css](https://animate.style)

---

*Built with ❤️ for ABC Public School, Jamshedpur*
