"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import Link from "next/link";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
  AnimatePresence,
} from "framer-motion";

/* ─── Constants ─── */
const TOTAL_FRAMES = 210;
const HERO_FRAME = 0; // Frame 0 fixes the jarring jump when scrolling begins
const FRAME_PATH = (i: number) =>
  `/sequence/ezgif-frame-${String(i + 1).padStart(3, "0")}.jpg`;

/* ─── Scrollytelling Beat config ─── */
interface Beat {
  id: string;
  title: string;
  subtitle: string;
  align: "center" | "left" | "right";
  start: number;
  end: number;
  cta?: boolean;
}

const BEATS: Beat[] = [
  {
    id: "beat-a",
    title: "The Aloha\nExperience",
    subtitle: "A tropical escape, frozen in time.",
    align: "left",
    start: 0.0,
    end: 0.2,
  },
  {
    id: "beat-b",
    title: "Explosive\nRefreshment",
    subtitle:
      "A dynamic eruption of carbonation and gravity-defying ice.",
    align: "right",
    start: 0.25,
    end: 0.45,
  },
  {
    id: "beat-c",
    title: "Artisan\nCraft",
    subtitle:
      "Fresh pineapple, vibrant mint, and the perfect cherry.",
    align: "left",
    start: 0.5,
    end: 0.7,
  },
  {
    id: "beat-d",
    title: "Taste\nParadise",
    subtitle: "Unleash the ultimate refreshment today.",
    align: "center",
    start: 0.65,
    end: 0.98,
    cta: true,
  },
];

/* ─── Beat Overlay component ─── */
function BeatOverlay({
  beat,
  scrollYProgress,
}: {
  beat: Beat;
  scrollYProgress: ReturnType<typeof useSpring>;
}) {
  const { start, end } = beat;

  const isFirst = start === 0.0;

  // Opacity: fade-in 10%, hold, fade-out 10% (first beat starts fully visible)
  const opacity = useTransform(
    scrollYProgress,
    [start, start + 0.05, end - 0.05, end],
    isFirst ? [1, 1, 1, 0] : [0, 1, 1, 0]
  );

  // Y motion: enter from 30px below, exit 30px above (first beat static on load)
  const y = useTransform(
    scrollYProgress,
    [start, start + 0.05, end - 0.05, end],
    isFirst ? [0, 0, 0, -30] : [30, 0, 0, -30]
  );

  return (
    <motion.div
      className={`beat-overlay beat-${beat.align}`}
      style={{ opacity, y }}
    >
      <div className="beat-content">
        <h2 className="beat-title" style={{ whiteSpace: "pre-line" }}>
          {beat.title}
        </h2>
        <p className="beat-subtitle">{beat.subtitle}</p>
        {beat.cta && (
          <motion.div
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            style={{ display: "inline-block" }}
          >
            <Link
              href="/explore"
              className="cta-button"
              style={{ textDecoration: "none", pointerEvents: "auto", display: "inline-flex" }}
            >
              Explore Now
              <span className="cta-button-arrow">→</span>
            </Link>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}

/* ─── Main Canvas Component ─── */
export default function AlohaCocktailCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const rafRef = useRef<number>(0);
  const currentFrameRef = useRef<number>(0);

  const [isLoading, setIsLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(0);
  const [imagesReady, setImagesReady] = useState(false);

  // Force scroll bar at top on load
  useEffect(() => {
    window.scrollTo(0, 0);
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  /* ─── Scroll tracking ─── */
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Using physics to make scrolling highly smooth and fluid (creativity)
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 45,
    damping: 25,
    mass: 0.5,
    restDelta: 0.0001,
  });

  /* ─── Scroll indicator opacity ─── */
  const scrollIndicatorOpacity = useTransform(
    smoothProgress,
    [0, 0.08],
    [1, 0]
  );

  /* ─── Preload images ─── */
  useEffect(() => {
    let loaded = 0;
    const images: HTMLImageElement[] = new Array(TOTAL_FRAMES);
    let cancelled = false;

    const loadImage = (index: number): Promise<void> => {
      return new Promise((resolve, reject) => {
        const img = new Image();
        img.src = FRAME_PATH(index);
        img.onload = async () => {
          if (cancelled) return;
          try {
            await img.decode();
          } catch (e) {
            // ignore decode errors
          }
          images[index] = img;
          loaded++;
          setLoadProgress(Math.round((loaded / TOTAL_FRAMES) * 100));
          resolve();
        };
        img.onerror = () => reject(new Error(`Failed to load frame ${index}`));
      });
    };

    // Load in batches of 10 for better performance
    const loadBatch = async (startIdx: number, batchSize: number) => {
      const promises: Promise<void>[] = [];
      for (
        let i = startIdx;
        i < Math.min(startIdx + batchSize, TOTAL_FRAMES);
        i++
      ) {
        promises.push(loadImage(i));
      }
      await Promise.all(promises);
    };

    const loadAll = async () => {
      try {
        // Load hero frame immediately for instant display (cleanest product shot)
        await loadImage(HERO_FRAME);

        // Load remaining in concurrent batches
        const batchSize = 15;
        for (let i = 1; i < TOTAL_FRAMES; i += batchSize) {
          if (cancelled) return;
          await loadBatch(i, batchSize);
        }

        if (!cancelled) {
          imagesRef.current = images;
          setImagesReady(true);
          // Slight delay for polish
          setTimeout(() => setIsLoading(false), 400);
        }
      } catch (err) {
        console.error("Image loading error:", err);
      }
    };

    loadAll();

    return () => {
      cancelled = true;
    };
  }, []);

  /* ─── Canvas rendering ─── */
  const renderFrame = useCallback(
    (frameIndex: number) => {
      const canvas = canvasRef.current;
      if (!canvas || !imagesReady) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const img = imagesRef.current[frameIndex];
      if (!img) return;

      // Upscale: enforce minimum 2x for maximum sharpness while optimizing performance
      const dpr = Math.max(2, window.devicePixelRatio || 1);
      const canvasWidth = canvas.clientWidth * dpr;
      const canvasHeight = canvas.clientHeight * dpr;

      if (canvas.width !== canvasWidth || canvas.height !== canvasHeight) {
        canvas.width = canvasWidth;
        canvas.height = canvasHeight;
      }

      ctx.clearRect(0, 0, canvasWidth, canvasHeight);

      // Ensure high sharpness
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";

      // "Cover" fit logic — fills viewport completely, no visible edges
      const imgAspect = img.naturalWidth / img.naturalHeight;
      const canvasAspect = canvasWidth / canvasHeight;

      let drawWidth: number, drawHeight: number, drawX: number, drawY: number;

      if (canvasAspect > imgAspect) {
        // Canvas is wider than image — fit to width, crop height
        drawWidth = canvasWidth;
        drawHeight = canvasWidth / imgAspect;
        drawX = 0;
        drawY = (canvasHeight - drawHeight) / 2;
      } else {
        // Canvas is taller than image — fit to height, crop width
        drawHeight = canvasHeight;
        drawWidth = canvasHeight * imgAspect;
        drawX = (canvasWidth - drawWidth) / 2;
        drawY = 0;
      }

      ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);

      // ── Mask Veo watermark (bottom-right corner) ──
      const maskW = 180 * dpr;
      const maskH = 80 * dpr;
      const maskX = canvasWidth - maskW;
      const maskY = canvasHeight - maskH;

      const gradH = ctx.createLinearGradient(maskX, maskY, maskX + maskW * 0.3, maskY);
      gradH.addColorStop(0, "rgba(0,0,0,0)");
      gradH.addColorStop(1, "#000000");
      ctx.fillStyle = gradH;
      ctx.fillRect(maskX, maskY, maskW, maskH);

      const gradV = ctx.createLinearGradient(maskX, maskY, maskX, maskY + maskH * 0.35);
      gradV.addColorStop(0, "rgba(0,0,0,0)");
      gradV.addColorStop(1, "#000000");
      ctx.fillStyle = gradV;
      ctx.fillRect(maskX, maskY, maskW, maskH);

      ctx.fillStyle = "#000000";
      ctx.fillRect(canvasWidth - 120 * dpr, canvasHeight - 50 * dpr, 120 * dpr, 50 * dpr);
    },
    [imagesReady]
  );

  /* ─── Drive canvas from scroll ─── */
  useMotionValueEvent(smoothProgress, "change", (latest) => {
    if (!imagesReady) return;

    const frameIndex = Math.min(
      Math.floor(latest * (TOTAL_FRAMES - 1)),
      TOTAL_FRAMES - 1
    );

    // Play from the hero frame correctly and smoothly sequence
    const displayFrame = latest < 0.005 ? HERO_FRAME : frameIndex;

    if (displayFrame !== currentFrameRef.current) {
      currentFrameRef.current = displayFrame;
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => renderFrame(displayFrame));
    }
  });

  /* ─── Initial render + resize ─── */
  useEffect(() => {
    if (!imagesReady) return;

    // Start with the hero frame (cleanest product shot) on initial render
    currentFrameRef.current = HERO_FRAME;
    renderFrame(HERO_FRAME);

    const handleResize = () => {
      renderFrame(currentFrameRef.current);
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(rafRef.current);
    };
  }, [imagesReady, renderFrame]);

  return (
    <>
      {/* ─── Loading Screen ─── */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            className="loading-container"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="spinner" />
            <span className="loading-logo">Aloha</span>
            <div className="loading-bar-track">
              <div
                className="loading-bar-fill"
                style={{ width: `${loadProgress}%` }}
              />
            </div>
            <span className="loading-percent">{loadProgress}%</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ─── Scroll Indicator ─── */}
      {!isLoading && (
        <motion.div
          className="scroll-indicator"
          style={{ opacity: scrollIndicatorOpacity }}
        >
          <span className="scroll-indicator-text">Scroll to Explore</span>
          <div className="scroll-indicator-line" />
        </motion.div>
      )}

      {/* Native Canvas Container without static CSS overlays */}

      {/* ─── Sticky Canvas Container ─── */}
      <div
        ref={containerRef}
        style={{ height: "500vh", position: "relative" }}
      >
        <motion.div
          initial={{ scale: 1.08 }}
          animate={{ scale: isLoading ? 1.08 : 1 }}
          transition={{ duration: 2.5, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: "sticky",
            top: 0,
            width: "100%",
            height: "100vh",
            overflow: "hidden",
          }}
        >
          <canvas
            ref={canvasRef}
            style={{
              width: "100%",
              height: "100%",
              display: "block",
              background: "#000000",
              outline: "none",
            }}
          />
        </motion.div>

        {/* ─── Text Overlays ─── */}
        {!isLoading &&
          BEATS.map((beat) => (
            <BeatOverlay
              key={beat.id}
              beat={beat}
              scrollYProgress={smoothProgress}
            />
          ))}
      </div>

      {/* ─── Noise Grain ─── */}
      <div className="noise-overlay" />
    </>
  );
}
