"use client";

import { SearchX } from "lucide-react";

import { Button } from "@/components/ui/button";

import HotelFilters from "./hotel-filters";
import HotelListCard from "./hotel-list-card";

import useHotelFilters, {
  sortOptions,
} from "@/features/hotels/hooks/use-hotel-filters";

export default function HotelListing({ hotels, destination }) {
  const {
    filters,
    appliedFilters,
    sortBy,
    isDirty,
    hasAppliedFilters,
    updateFilter,
    applyFilters,
    resetFilters,
    updateSort,
    searchQuery,
  } = useHotelFilters();

  // Filter hotels
  const minPrice = Number(appliedFilters.minPrice || 0);

  const maxPrice =
    appliedFilters.maxPrice === "" ? Infinity : Number(appliedFilters.maxPrice);

  const filteredHotels = hotels.filter((hotel) => {
    const matchesPrice =
      hotel.pricePerNight >= minPrice && hotel.pricePerNight <= maxPrice;

    const matchesType =
      appliedFilters.propertyTypes.length === 0 ||
      appliedFilters.propertyTypes.includes(hotel.propertyType);

    const matchesRating = hotel.rating >= appliedFilters.rating;

    const matchesAmenities = appliedFilters.amenities.every((amenity) =>
      hotel.amenities.includes(amenity),
    );

    return matchesPrice && matchesType && matchesRating && matchesAmenities;
  });

  // Sort filtered hotels
  const sortedHotels = [...filteredHotels].sort((a, b) => {
    switch (sortBy) {
      case "price_asc":
        return a.pricePerNight - b.pricePerNight;

      case "price_desc":
        return b.pricePerNight - a.pricePerNight;

      case "rating_desc":
        return b.rating - a.rating;

      default:
        return 0;
    }
  });

  return (
    <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
      {/* Left Sidebar */}
      <HotelFilters
        filters={filters}
        onChange={updateFilter}
        onApply={applyFilters}
        onReset={resetFilters}
        isDirty={isDirty}
        hasAppliedFilters={hasAppliedFilters}
      />

      {/* Right Side */}
      <section
        className="
          flex min-w-0 flex-col gap-4
          lg:max-h-[calc(100dvh-15rem)]
        "
      >
        {/* Results Header */}
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-4">
          <h1 className="text-2xl font-bold md:text-3xl">
            {destination ? `Stays in ${destination}` : "Explore stays"}
          </h1>

          <div className="flex flex-wrap items-center gap-3">
            {/* Results Count */}
            <p className="text-sm text-muted-foreground">
              {sortedHotels.length}{" "}
              {sortedHotels.length === 1
                ? "property found"
                : "properties found"}
            </p>

            {/* Sorting */}
            <select
              aria-label="Sort hotels"
              value={sortBy}
              onChange={(event) => updateSort(event.target.value)}
              className="
                h-9 rounded-lg border border-input
                bg-background px-3 text-sm outline-none
                focus:ring-2 focus:ring-ring
              "
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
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
          {sortedHotels.length > 0 ? (
            sortedHotels.map((hotel) => (
              <HotelListCard
                key={hotel.id}
                hotel={hotel}
                searchQuery={searchQuery}
              />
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
