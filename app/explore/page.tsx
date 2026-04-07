"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { useRef, useEffect } from "react";

/* ─── Ingredient data ─── */
const INGREDIENTS = [
  {
    name: "Golden Pineapple Juice",
    amount: "120ml",
    description: "Freshly pressed Hawaiian pineapple, sun-ripened for peak sweetness.",
    icon: "🍍",
  },
  {
    name: "Aged Rum",
    amount: "60ml",
    description: "Three-year Caribbean dark rum with notes of vanilla and caramel.",
    icon: "🥃",
  },
  {
    name: "Coconut Cream",
    amount: "30ml",
    description: "Cold-pressed organic coconut for a velvety tropical body.",
    icon: "🥥",
  },
  {
    name: "Fresh Lime",
    amount: "15ml",
    description: "Hand-squeezed Key limes for a bright citrus balance.",
    icon: "🍋",
  },
  {
    name: "Mint Leaves",
    amount: "6 leaves",
    description: "Garden-fresh spearmint, gently muddled for aromatic complexity.",
    icon: "🌿",
  },
  {
    name: "Maraschino Cherry",
    amount: "1 garnish",
    description: "Luxardo-style cherry to crown the perfect presentation.",
    icon: "🍒",
  },
];

/* ─── Step data ─── */
const STEPS = [
  {
    num: "01",
    title: "Prepare the Glass",
    desc: "Fill a highball glass with crystal-clear ice cubes to the brim. Let it chill for 30 seconds while you prepare the cocktail.",
  },
  {
    num: "02",
    title: "Muddle & Mix",
    desc: "In a shaker, gently muddle the mint leaves with lime juice. Add the rum, pineapple juice, and coconut cream. Shake vigorously for 15 seconds.",
  },
  {
    num: "03",
    title: "Strain & Pour",
    desc: "Double-strain over the ice-filled glass. Pour slowly to create a beautiful golden cascade through the ice.",
  },
  {
    num: "04",
    title: "Garnish & Serve",
    desc: "Crown with a fresh pineapple wedge, a sprig of mint, and a single Luxardo cherry. Insert a striped paper straw. Taste paradise.",
  },
];

/* ─── Fade-in animation variants ─── */
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  }),
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

export default function ExplorePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroImgY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const heroImgScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  // Ensure scroll is at top upon entering new page
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="explore-page">
      {/* ─── Navigation Bar ─── */}
      <nav className="explore-nav">
        <Link href="/" className="explore-nav-back">
          <span className="explore-nav-arrow">←</span>
          <span>Back</span>
        </Link>
        <span className="explore-nav-brand">ALOHA</span>
        <span className="explore-nav-tag">Est. 2024</span>
      </nav>

      {/* ─── Hero Section ─── */}
      <section ref={heroRef} className="explore-hero">
        <motion.div
          className="explore-hero-img-wrapper"
          style={{ y: heroImgY, scale: heroImgScale, opacity: heroOpacity }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/sequence/ezgif-frame-060.jpg"
            alt="Aloha Pineapple Cocktail"
            className="explore-hero-img"
          />
          <div className="explore-hero-img-vignette" />
        </motion.div>
        <motion.div
          className="explore-hero-content"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="explore-hero-eyebrow">Signature Cocktail</span>
          <h1 className="explore-hero-title">
            Aloha Pineapple
            <br />
            <span className="explore-hero-title-accent">Cocktail</span>
          </h1>
          <p className="explore-hero-desc">
            A masterful blend of sun-ripened pineapple, aged Caribbean rum, and
            velvety coconut — served over crystal ice with a crown of fresh
            tropical garnishes.
          </p>
          <div className="explore-hero-meta">
            <div className="explore-meta-item">
              <span className="explore-meta-label">Prep Time</span>
              <span className="explore-meta-value">5 min</span>
            </div>
            <div className="explore-meta-divider" />
            <div className="explore-meta-item">
              <span className="explore-meta-label">Difficulty</span>
              <span className="explore-meta-value">Medium</span>
            </div>
            <div className="explore-meta-divider" />
            <div className="explore-meta-item">
              <span className="explore-meta-label">Serves</span>
              <span className="explore-meta-value">1</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ─── Ingredients Section ─── */}
      <section className="explore-section">
        <motion.div
          className="explore-section-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          custom={0}
        >
          <span className="explore-section-eyebrow">What Goes In</span>
          <h2 className="explore-section-title">Ingredients</h2>
          <p className="explore-section-subtitle">
            Every element hand-selected for the perfect tropical symphony.
          </p>
        </motion.div>

        <motion.div
          className="explore-ingredients-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
        >
          {INGREDIENTS.map((ing, i) => (
            <motion.div
              key={ing.name}
              className="explore-ingredient-card"
              variants={fadeUp}
              custom={i}
            >
              <span className="explore-ingredient-icon">{ing.icon}</span>
              <div className="explore-ingredient-info">
                <div className="explore-ingredient-top">
                  <h3 className="explore-ingredient-name">{ing.name}</h3>
                  <span className="explore-ingredient-amount">{ing.amount}</span>
                </div>
                <p className="explore-ingredient-desc">{ing.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ─── How To Make Section ─── */}
      <section className="explore-section">
        <motion.div
          className="explore-section-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          custom={0}
        >
          <span className="explore-section-eyebrow">The Art of Mixing</span>
          <h2 className="explore-section-title">How It&apos;s Made</h2>
          <p className="explore-section-subtitle">
            Four precise steps from ingredients to paradise.
          </p>
        </motion.div>

        <div className="explore-steps">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.num}
              className="explore-step"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeUp}
              custom={i}
            >
              <div className="explore-step-num-wrapper">
                <span className="explore-step-num">{step.num}</span>
                {i < STEPS.length - 1 && <div className="explore-step-line" />}
              </div>
              <div className="explore-step-content">
                <h3 className="explore-step-title">{step.title}</h3>
                <p className="explore-step-desc">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ─── Flavor Profile Section ─── */}
      <section className="explore-section">
        <motion.div
          className="explore-section-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          custom={0}
        >
          <span className="explore-section-eyebrow">Tasting Notes</span>
          <h2 className="explore-section-title">Flavor Profile</h2>
        </motion.div>

        <motion.div
          className="explore-flavor-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
        >
          {[
            { label: "Sweet", value: 85, color: "#FFD700" },
            { label: "Tropical", value: 95, color: "#FF8C00" },
            { label: "Citrus", value: 60, color: "#7CFC00" },
            { label: "Creamy", value: 70, color: "#F5DEB3" },
            { label: "Boozy", value: 45, color: "#CD853F" },
          ].map((f, i) => (
            <motion.div
              key={f.label}
              className="explore-flavor-item"
              variants={fadeUp}
              custom={i}
            >
              <div className="explore-flavor-label-row">
                <span className="explore-flavor-label">{f.label}</span>
                <span className="explore-flavor-pct">{f.value}%</span>
              </div>
              <div className="explore-flavor-bar-track">
                <motion.div
                  className="explore-flavor-bar-fill"
                  style={{ background: f.color }}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${f.value}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ─── CTA Footer ─── */}
      <section className="explore-cta-section">
        <motion.div
          className="explore-cta-content"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          custom={0}
        >
          <h2 className="explore-cta-title">Ready to Taste Paradise?</h2>
          <p className="explore-cta-subtitle">
            Experience the Aloha Pineapple Cocktail at your nearest craft bar,
            or make it yourself with our curated ingredient kit.
          </p>
          <div className="explore-cta-buttons">
            <Link href="/" className="cta-button">
              ← Back to Experience
            </Link>
            <button className="cta-button cta-button-primary">
              Order Ingredient Kit
              <span className="cta-button-arrow">→</span>
            </button>
          </div>
        </motion.div>
      </section>

      {/* ─── Footer ─── */}
      <footer className="explore-footer">
        <div className="explore-footer-divider" />
        <p className="explore-footer-brand">Aloha Pineapple Cocktail</p>
        <p className="explore-footer-tagline">Crafted with passion. Served with style.</p>
      </footer>
    </main>
  );
}
