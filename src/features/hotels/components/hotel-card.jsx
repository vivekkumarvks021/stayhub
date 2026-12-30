import Image from "next/image";
import { MapPin, Star } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

const currencyFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export default function HotelCard({ hotel }) {
  return (
    <Card className="group gap-0 overflow-hidden py-0 transition-shadow hover:shadow-lg">
      {/* Hotel Image */}
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={hotel.image}
          alt={hotel.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <CardContent className="flex flex-1 flex-col gap-4 p-5">
        {/* Hotel Information */}
        <div className="space-y-2">
          <h3 className="text-lg font-semibold">{hotel.name}</h3>

          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <MapPin className="size-4 shrink-0" />
            {hotel.location}
          </div>

          <div className="flex items-center gap-2 text-sm">
            <Star className="size-4 fill-amber-400 text-amber-400" />

            <span className="font-semibold">{hotel.rating}</span>

            <span className="text-muted-foreground">
              ({hotel.reviewCount} reviews)
            </span>
          </div>
        </div>

        {/* Amenities */}
        <div className="flex flex-wrap gap-2">
          {hotel.amenities.map((amenity) => (
            <span
              key={amenity}
              className="rounded-md bg-muted px-2.5 py-1 text-xs text-muted-foreground"
            >
              {amenity}
            </span>
          ))}
        </div>

        {/* Pricing */}
        <div className="mt-auto flex items-end justify-between border-t pt-4">
          <div>
            <p className="text-xs text-muted-foreground">Starting from</p>

            <p className="text-xl font-bold text-primary">
              {currencyFormatter.format(hotel.pricePerNight)}
              <span className="ml-1 text-xs font-normal text-muted-foreground">
                / night
              </span>
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
