import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MapPin, Star, Check } from "lucide-react";

import { featuredHotels } from "@/features/home/data/featured-hotels";

const currencyFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export const metadata = {
  title: "Hotel Details | StayHub",
};

export default async function HotelDetailsPage({ params, searchParams }) {
  const { hotelId } = await params;
  const query = await searchParams;

  const hotel = featuredHotels.find((item) => String(item.id) === hotelId);

  console.log("Hotel ID:", hotelId);
  console.log("Hotel found:", hotel);

  if (!hotel) {
    notFound();
  }

  return (
    <main className="flex-1 bg-background">
      <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 md:px-6">
        {/* Back Navigation */}
        <Link
          href={{
            pathname: "/hotels",
            query,
          }}
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"
        >
          <ArrowLeft className="size-4" />
          Back to search results
        </Link>

        {/* Hotel Header */}
        <div className="space-y-3">
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
            {hotel.name}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="size-4" />
              {hotel.location}
            </div>

            <div className="flex items-center gap-2">
              <Star className="size-4 fill-amber-400 text-amber-400" />

              <span className="font-semibold">{hotel.rating}</span>

              <span className="text-muted-foreground">
                ({hotel.reviewCount} reviews)
              </span>
            </div>
          </div>
        </div>

        {/* Hotel Image */}
        <div className="relative h-64 overflow-hidden rounded-xl md:h-105">
          <Image
            src={hotel.image}
            alt={hotel.name}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>

        {/* Hotel Information */}
        <div className="grid items-start gap-6 lg:grid-cols-[1fr_360px]">
          {/* Amenities */}
          <section className="space-y-5 rounded-xl border bg-card p-6">
            <h2 className="text-xl font-semibold">Popular amenities</h2>

            <div className="grid grid-cols-2 gap-4">
              {hotel.amenities.map((amenity) => (
                <div key={amenity} className="flex items-center gap-3 text-sm">
                  <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Check className="size-4" />
                  </div>

                  {amenity}
                </div>
              ))}
            </div>
          </section>

          {/* Price Summary */}
          <aside className="space-y-3 rounded-xl border bg-card p-6">
            <p className="text-sm text-muted-foreground">Starting from</p>

            <p className="text-3xl font-bold text-primary">
              {currencyFormatter.format(hotel.pricePerNight)}

              <span className="ml-1 text-sm font-normal text-muted-foreground">
                / night
              </span>
            </p>
          </aside>
        </div>
      </div>
    </main>
  );
}
