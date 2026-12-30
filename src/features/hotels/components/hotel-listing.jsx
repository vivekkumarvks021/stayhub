"use client";

import { useState } from "react";
import { SearchX } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import HotelFilters from "./hotel-filters";
import HotelListCard from "./hotel-list-card";

const initialFilters = {
  minPrice: "0",
  maxPrice: "15000",
  propertyTypes: [],
  amenities: [],
  rating: 0,
};

export default function HotelListing({ hotels, destination }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [localFilters, setFilters] = useState(initialFilters);

  const propertyTypes = (searchParams.get("propertyType") ?? "")
    .split(",")
    .filter((type) => ["hotel", "resort", "villa", "apartment"].includes(type));

  const filters = {
    ...localFilters,
    propertyTypes,
  };

  function updatePropertyTypes(values) {
    const params = new URLSearchParams(searchParams.toString());

    if (values.length > 0) {
      params.set("propertyType", values.join(","));
    } else {
      params.delete("propertyType");
    }

    const query = params.toString();

    router.replace(query ? `/hotels?${query}` : "/hotels", {
      scroll: false,
    });
  }

  function handleFilterChange(key, value) {
    if (key === "propertyTypes") {
      updatePropertyTypes(value);
      return;
    }

    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  }

  function resetFilters() {
    setFilters(initialFilters);
    updatePropertyTypes([]);
  }

  const filteredHotels = hotels.filter((hotel) => {
    const minPrice = Number(filters.minPrice || 0);

    const maxPrice =
      filters.maxPrice === "" ? Infinity : Number(filters.maxPrice);

    const matchesPrice =
      hotel.pricePerNight >= minPrice && hotel.pricePerNight <= maxPrice;

    const matchesType =
      filters.propertyTypes.length === 0 ||
      filters.propertyTypes.includes(hotel.propertyType);

    const matchesRating = hotel.rating >= filters.rating;

    const matchesAmenities = filters.amenities.every((amenity) =>
      hotel.amenities.includes(amenity),
    );

    return matchesPrice && matchesType && matchesRating && matchesAmenities;
  });

  return (
    <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
      {/* Left Sidebar */}
      <HotelFilters
        filters={filters}
        onChange={handleFilterChange}
        onReset={resetFilters}
      />

      {/* Right Side */}
      <section
        className="
            flex min-w-0 flex-col gap-4
            lg:max-h-[calc(100dvh-15rem)]
        "
      >
        {/* Fixed Results Header */}
        <div className="flex shrink-0 items-center justify-between gap-4">
          <h1 className="text-2xl font-bold md:text-3xl">
            {destination ? `Stays in ${destination}` : "Explore stays"}
          </h1>

          <p className="text-sm text-muted-foreground">
            {filteredHotels.length} properties found
          </p>
        </div>

        {/* Scrollable Hotel Results */}
        <div
          className="
                min-h-0 space-y-4
                lg:overflow-y-auto
                lg:overscroll-y-auto
                lg:[scrollbar-gutter:stable]
                lg:pr-2
            "
          tabIndex={0}
          role="region"
          aria-label="Hotel search results"
        >
          {filteredHotels.length > 0 ? (
            filteredHotels.map((hotel) => (
              <HotelListCard key={hotel.id} hotel={hotel} />
            ))
          ) : (
            <div className="flex flex-col items-center gap-4 rounded-xl border bg-card px-6 py-16 text-center">
              <SearchX className="size-12 text-muted-foreground" />

              <h2 className="text-lg font-semibold">No properties found</h2>

              <p className="text-sm text-muted-foreground">
                Try changing your search filters.
              </p>

              <Button variant="outline" onClick={resetFilters}>
                Reset filters
              </Button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
