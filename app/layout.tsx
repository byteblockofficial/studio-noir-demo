import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://studio-noir.vercel.app"),
  title: { default: "Studio Noir | Hair Salon in Chorlton", template: "%s | Studio Noir" },
  description: "Boutique hair salon in Chorlton, Manchester. Colour, balayage, keratin, bridal. Award nominated 2024. Book online.",
  openGraph: { siteName: "Studio Noir", locale: "en_GB", type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <a href="#main" className="skip-link">Skip to main content</a>
        <Nav />
        <main id="main" className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
