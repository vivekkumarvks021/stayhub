import Image from "next/image";
import { MapPin, Star } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const currencyFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export default function HotelListCard({ hotel, searchQuery = "" }) {
  const href = `/hotels/${hotel.id}${searchQuery ? `?${searchQuery}` : ""}`;

  return (
    <article className="group flex flex-col gap-4 rounded-xl border bg-card p-3 text-card-foreground transition-shadow hover:shadow-md md:flex-row">
      {/* Hotel Image */}
      <div className="relative h-52 w-full shrink-0 overflow-hidden rounded-lg md:h-auto md:min-h-48 md:w-60">
        <Image
          src={hotel.image}
          alt={hotel.name}
          fill
          sizes="(max-width: 768px) 100vw, 240px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Hotel Information */}
      <div className="flex min-w-0 flex-1 flex-col gap-3 py-2">
        <h2 className="text-xl font-semibold">{hotel.name}</h2>

        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <MapPin className="size-4 shrink-0" />
          {hotel.location}
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2 text-sm">
          <Star className="size-4 fill-amber-400 text-amber-400" />

          <span className="font-semibold">{hotel.rating}</span>

          <span className="text-muted-foreground">
            ({hotel.reviewCount} reviews)
          </span>
        </div>

        {/* Amenities */}
        <div className="flex flex-wrap gap-2">
          {hotel.amenities.map((amenity) => (
            <span
              key={amenity}
              className="rounded-md bg-muted px-2.5 py-1.5 text-xs text-muted-foreground"
            >
              {amenity}
            </span>
          ))}
        </div>
      </div>

      {/* Price and Action */}
      <div className="flex shrink-0 flex-col justify-center gap-4 border-t p-3 md:w-44 md:border-l md:border-t-0">
        <div>
          <p className="text-xs text-muted-foreground">Starting from</p>

          <p className="mt-1 text-2xl font-bold text-primary">
            {currencyFormatter.format(hotel.pricePerNight)}
          </p>

          <p className="text-xs text-muted-foreground">per night</p>
        </div>

        <Link href={href}>
          <Button className="w-full">View Details</Button>
        </Link>
      </div>
    </article>
  );
}
