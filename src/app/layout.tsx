import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap"
});

export const metadata: Metadata = {
  title: "TerraSentinel — The Hidden Cost of Mining in Serbia",
  description:
    "Making the hidden cost of mining visible — before the damage is done. Real, sourced data on Serbia's mining facilities, an interactive disaster simulator, and a new-site suitability explorer.",
  keywords: [
    "TerraSentinel",
    "Serbia mining",
    "sustainable development",
    "mining transparency",
    "environmental risk",
    "SDG"
  ]
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="relative min-h-screen bg-base font-sans text-text-primary antialiased">
        <div className="pointer-events-none fixed inset-0 z-0 bg-grain" aria-hidden="true" />
        <div className="relative z-10 flex min-h-screen flex-col">
          <Nav />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
