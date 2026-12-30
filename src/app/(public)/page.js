import FeaturedHotels from "@/features/home/components/featured-hotels";
import HeroSection from "@/features/home/components/hero-section";
import PopularDestinations from "@/features/home/components/popular-destinations";

export default function Home() {
  return (
    <main className="flex-1 bg-background text-foreground">
      <HeroSection />
      <PopularDestinations />
      <FeaturedHotels />
    </main>
  );
}
