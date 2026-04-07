import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Aloha Pineapple Cocktail — A Tropical Experience",
  description:
    "A premium scrollytelling experience showcasing the Aloha Pineapple Cocktail with dynamic liquid splashes and crystal-clear ice frozen in mid-air.",
  openGraph: {
    title: "Aloha Pineapple Cocktail",
    description:
      "A tropical escape, frozen in time. Discover the Aloha experience.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body
        style={{
          fontFamily: "'Inter', sans-serif",
          background: "#000000",
          margin: 0,
          padding: 0,
        }}
      >
        {children}
      </body>
    </html>
  );
}
