import HotelCard from "@/features/hotels/components/hotel-card";
import { featuredHotels } from "../data/featured-hotels";

export default function FeaturedHotels() {
  return (
    <section
      id="featured-hotels"
      className="mx-auto w-full max-w-7xl px-4 py-10 md:px-6"
    >
      <div className="mb-6 space-y-1">
        <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
          Featured hotels
        </h2>

        <p className="text-sm text-muted-foreground">
          Discover exceptional stays for your next trip.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {featuredHotels.map((hotel) => (
          <HotelCard key={hotel.id} hotel={hotel} />
        ))}
      </div>
    </section>
  );
}
