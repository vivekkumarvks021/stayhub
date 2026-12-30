import HotelListing from "@/features/hotels/components/hotel-listing";
import HotelSearchForm from "@/features/home/components/hotel-search-form";
import { featuredHotels } from "@/features/home/data/featured-hotels";

export const metadata = {
  title: "Explore Hotels | StayHub",
};

function getParam(value) {
  return typeof value === "string" ? value : "";
}

function getCount(value, fallback, min, max) {
  const raw = getParam(value);

  if (!raw) return fallback;

  const count = Number(raw);

  return Number.isInteger(count) && count >= min && count <= max
    ? count
    : fallback;
}

export default async function HotelsPage({ searchParams }) {
  const params = await searchParams;

  const initialValues = {
    destination: getParam(params.destination),
    checkIn: getParam(params.checkIn),
    checkOut: getParam(params.checkOut),
    adults: getCount(params.adults, 2, 1, 10),
    children: getCount(params.children, 0, 0, 10),
    rooms: getCount(params.rooms, 1, 1, 10),
  };

  const destination = initialValues.destination
    .split(",")[0]
    .trim()
    .toLowerCase();

  const hotels = featuredHotels.filter((hotel) =>
    hotel.location.toLowerCase().includes(destination),
  );

  return (
    <main className="flex-1 bg-background">
      <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 md:px-6">
        {/* Search Form */}
        <HotelSearchForm
          key={JSON.stringify(initialValues)}
          initialValues={initialValues}
          compact
        />

        {/* Hotel Results */}
        <HotelListing hotels={hotels} destination={initialValues.destination} />
      </div>
    </main>
  );
}
