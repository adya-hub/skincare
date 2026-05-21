import HeroVertical from "@/components/home/HeroVertical";
import TrustBadges from "@/components/home/TrustBadges";
import ProductSection from "@/components/home/ProductSection";
import IngredientSpotlight from "@/components/home/IngredientSpotlight";
import HowToUse from "@/components/home/HowToUse";
import OfferBanner from "@/components/home/OfferBanner";
import ReviewsSection from "@/components/home/ReviewsSection";

export default function Home() {
  return (
    <div className="relative">
      {/* 1. HERO — Vertical cinematic scroll */}
      <HeroVertical />

      {/* 2. TRUST BADGES */}
      <TrustBadges />

      {/* 3. PRODUCTS */}
      <ProductSection />

      {/* 4. INGREDIENT SPOTLIGHT */}
      <IngredientSpotlight />

      {/* 5. HOW TO USE */}
      <HowToUse />

      {/* 6. OFFER BANNER */}
      <OfferBanner />

      {/* 7. REVIEWS */}
      <ReviewsSection />
    </div>
  );
}
