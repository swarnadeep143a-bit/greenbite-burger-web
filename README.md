# GreenBite — Craft Plant-Based Burger Cafe

An interactive, responsive cafe-restaurant web prototype built with **React**, **Vite**, and **Tailwind CSS**. Originally adapted from a Figma UI layout and elevated into a tactile, playful restaurant portfolio piece featuring custom typography (`Fraunces` + `Plus Jakarta Sans`), an interactive pointer-reactive cafe background, and a live 3D mouse-tracking chef character.

**Live Demo (GitHub Pages):** `https://swarnadeep143a-bit.github.io/greenbite-burger-web/`

## Key Features
- **Mouse-Tracking 3D Chef Character (`src/components/InteractiveChefCharacter.jsx`):** Tracks the pointer across the entire viewport with spring-smoothed 3D head tilt (`rotateX`, `rotateY`, `rotateZ`), 2.5D facial depth parallax, independent pupil gaze tracking inside clipped sockets, eyebrow lift, and natural periodic blinking.
- **Interactive Cafe Atmosphere (`src/components/CafeBackgroundLayer.jsx`):** Analog paper grain, printed menu dot grid, warm light pools, and pointer-parallax culinary doodles (herb leaves, burger stamps, sesame specks).
- **Playful Cafe Typography & Double-Bezel Cards:** `Fraunces` display typography paired with `Plus Jakarta Sans`, floating cream island navbar, tactile button-in-button CTAs, and double-bezel step cards.
- **Full Interactive Prototype:** Search modal, slide-over shopping bag with live quantity/total updates, favorite toggles, product quick-view modal, testimonial peek carousel, and newsletter form.

## Screenshots

### Hero & Floating Island Header
![Hero and Redesigned Header](screenshots/01-hero-header.png)

### Hot Menu Picks
![Hot Menu Picks](screenshots/02-hot-menu-picks.png)

### 50% Off Combo Banner
![Promo Banner](screenshots/03-promo-banner.png)

### Meet Our Kitchen — Interactive Mouse-Tracking Chef
![Mouse-Tracking Chef](screenshots/04-mouse-tracking-chef.png)

### Three Fresh Steps
![How It Works](screenshots/05-how-it-works.png)

### Guest Reviews & Footer
![Testimonials and Footer](screenshots/06-testimonials-footer.png)

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```
