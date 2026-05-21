import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MobileNav from "@/components/layout/MobileNav";
import CartSidebar from "@/components/cart/CartSidebar";
import SearchOverlay from "@/components/layout/SearchOverlay";
import QuickView from "@/components/shop/QuickView";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-cormorant",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-dm-sans",
});

export const metadata: Metadata = {
  title: "KYNARAA | Luxury Botanical Skincare",
  description: "High-performance organic elixirs crafted with clinical precision for timeless radiance.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body className="font-sans antialiased min-h-screen bg-brand-cream dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 selection:bg-luxury-gold-200 selection:text-neutral-900">
        <Providers>
          <AnnouncementBar />
          <Navbar />
          <MobileNav />
          <CartSidebar />
          <SearchOverlay />
          <QuickView />
          <main>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
