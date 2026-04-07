# Aloha Cocktail 🍍

An immersive, high-performance scrollytelling landing page and e-commerce experience for a premium pineapple cocktail brand, built with Next.js and React.

## 🌟 Sneak Peek

Here are some frames from the scrollytelling experience:

<div align="center">
  <img src="public/sequence/ezgif-frame-001.jpg" width="30%" alt="Frame 1"/>
  <img src="public/sequence/ezgif-frame-100.jpg" width="30%" alt="Frame 100"/>
  <img src="public/sequence/ezgif-frame-200.jpg" width="30%" alt="Frame 200"/>
</div>

## 📖 About The Project

**Aloha Cocktail** is designed to push the boundaries of modern web design, offering a fluid and engaging 60fps scrollytelling journey. As the user scrolls, the page smoothly animates through a sequence of high-quality photorealistic frames, creating a cinematic experience that highlights the premium quality of the pineapple cocktail. This project demonstrates advanced frontend techniques, combining performance optimization with stunning visual aesthetics.

### ✨ Key Features
- **Scrollytelling:** Seamless 60fps animation sequence driven by user scroll interactions.
- **Premium Aesthetics:** Sophisticated dark mode interfaces, vibrant accents, and smooth typography.
- **High Performance:** Preloaded sequence frames for zero-lag rendering onto an HTML5 Canvas.
- **Engaging UI/UX:** Smooth micro-animations and interactive explore views.

## 🛠️ Built With

- [Next.js](https://nextjs.org/)
- [React](https://reactjs.org/)
- [Framer Motion](https://www.framer.com/motion/)
- [Tailwind CSS](https://tailwindcss.com/)

## 🚀 Getting Started

Follow these simple instructions to get a local copy of the project up and running.

### Prerequisites

Ensure you have Node.js and npm (or your preferred package manager) installed.

### Installation

1. Install dependencies
   ```bash
   npm install
   # or yarn install / pnpm install / bun install
   ```

2. Start the development server
   ```bash
   npm run dev
   # or yarn dev / pnpm dev / bun dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) with your browser to experience the scrollytelling journey.

## 🎨 Project Structure

- `app/`: Next.js App Router for page layouts and routes navigation mapping.
- `components/`: Modular React components including the main `AlohaCocktailCanvas` scrollytelling engine.
- `public/sequence/`: Contains the high-fidelity pre-rendered image sequence frames used for the cinematic scroll effect.
