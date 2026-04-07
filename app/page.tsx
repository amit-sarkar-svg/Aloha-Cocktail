import type { Metadata } from "next";
import AlohaCocktailCanvas from "@/components/AlohaCocktailCanvas";

export const metadata: Metadata = {
  title: "Aloha Pineapple Cocktail — A Tropical Experience",
  description:
    "Discover the Aloha Pineapple Cocktail — a dynamic, gravity-defying tropical escape frozen in time. Premium artisan craft cocktail experience.",
};

export default function Home() {
  return (
    <main
      style={{ background: "#000000", minHeight: "100vh" }}
    >
      <AlohaCocktailCanvas />
      {/* ─── Footer ─── */}
      <footer
        style={{
          background: "#000000",
          padding: "4rem 2rem 2rem",
          textAlign: "center",
        }}
      >
        <div
          style={{
            maxWidth: "600px",
            margin: "0 auto",
          }}
        >
          <div
            style={{
              width: "40px",
              height: "1px",
              background: "rgba(218, 165, 32, 0.3)",
              margin: "0 auto 2rem",
            }}
          />
          <p
            style={{
              fontSize: "0.7rem",
              fontWeight: 300,
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              color: "rgba(255, 255, 255, 0.25)",
              marginBottom: "0.5rem",
            }}
          >
            Aloha Pineapple Cocktail
          </p>
          <p
            style={{
              fontSize: "0.65rem",
              fontWeight: 300,
              letterSpacing: "0.15em",
              color: "rgba(255, 255, 255, 0.12)",
            }}
          >
            Crafted with passion. Served with style.
          </p>
        </div>
      </footer>
    </main>
  );
}
