import HeroSection from "@/features/home/components/hero-section";
import PopularDestinations from "@/features/home/components/popular-destinations";
import FeaturedHotels from "@/features/home/components/featured-hotels";
import PropertyTypes from "@/features/home/components/property-types";

export default function Home() {
  return (
    <main className="flex-1 bg-background text-foreground">
      <HeroSection />
      <PopularDestinations />
      <FeaturedHotels />
      <PropertyTypes />
    </main>
  );
}
