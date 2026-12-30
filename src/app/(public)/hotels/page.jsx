import HotelListCard from "@/features/hotels/components/hotel-list-card";
import { featuredHotels } from "@/features/home/data/featured-hotels";

export const metadata = {
  title: "Explore Hotels | StayHub",
};

export default function HotelsPage() {
  return (
    <main className="flex-1 bg-background">
      <div className="mx-auto max-w-7xl px-4 py-8 md:px-6">
        {/* Page Heading */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Explore stays</h1>

            <p className="mt-1 text-sm text-muted-foreground">
              Find your perfect stay.
            </p>
          </div>

          <p className="text-sm text-muted-foreground">
            {featuredHotels.length} properties found
          </p>
        </div>

        {/* Hotel Results */}
        <div className="space-y-4">
          {featuredHotels.map((hotel) => (
            <HotelListCard key={hotel.id} hotel={hotel} />
          ))}
        </div>
      </div>
    </main>
  );
}
