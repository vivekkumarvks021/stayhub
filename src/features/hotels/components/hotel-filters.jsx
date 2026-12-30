"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const propertyTypes = [
  { label: "Hotels", value: "hotel" },
  { label: "Resorts", value: "resort" },
  { label: "Villas", value: "villa" },
  { label: "Apartments", value: "apartment" },
];

const amenities = [
  "Free Wi-Fi",
  "Swimming Pool",
  "Breakfast",
  "Parking",
  "Restaurant",
];

const ratings = [4.0, 4.5, 4.8];

export default function HotelFilters({ filters, onChange, onReset }) {
  function toggleFilter(key, value) {
    const selected = filters[key];

    onChange(
      key,
      selected.includes(value)
        ? selected.filter((item) => item !== value)
        : [...selected, value],
    );
  }

  return (
    <aside
      className="
            h-fit space-y-6 rounded-xl border bg-card p-5
            lg:max-h-[calc(100dvh-15rem)]
            lg:overflow-y-auto
            lg:overscroll-y-contain
            lg:[scrollbar-gutter:stable]
        "
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Filters</h2>

        <Button
          variant="ghost"
          size="sm"
          className="text-primary"
          onClick={onReset}
        >
          Reset
        </Button>
      </div>

      {/* Price Range */}
      <div className="space-y-4 border-t pt-5">
        <h3 className="text-sm font-semibold">Price per night</h3>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label
              htmlFor="min-price"
              className="text-xs text-muted-foreground"
            >
              Minimum (₹)
            </label>

            <Input
              id="min-price"
              type="number"
              min={0}
              value={filters.minPrice}
              onChange={(e) => onChange("minPrice", e.target.value)}
            />
          </div>

          <div className="space-y-1">
            <label
              htmlFor="max-price"
              className="text-xs text-muted-foreground"
            >
              Maximum (₹)
            </label>

            <Input
              id="max-price"
              type="number"
              min={0}
              value={filters.maxPrice}
              onChange={(e) => onChange("maxPrice", e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Property Types */}
      <div className="space-y-3 border-t pt-5">
        <h3 className="text-sm font-semibold">Property type</h3>

        {propertyTypes.map(({ label, value }) => (
          <label
            key={value}
            className="flex cursor-pointer items-center gap-3 text-sm"
          >
            <input
              type="checkbox"
              className="size-4 accent-primary"
              checked={filters.propertyTypes.includes(value)}
              onChange={() => toggleFilter("propertyTypes", value)}
            />

            {label}
          </label>
        ))}
      </div>

      {/* Guest Ratings */}
      <div className="space-y-3 border-t pt-5">
        <h3 className="text-sm font-semibold">Guest rating</h3>

        {[0, ...ratings].map((rating) => (
          <label
            key={rating}
            className="flex cursor-pointer items-center gap-3 text-sm"
          >
            <input
              type="radio"
              name="guest-rating"
              className="size-4 accent-primary"
              checked={filters.rating === rating}
              onChange={() => onChange("rating", rating)}
            />

            {rating === 0 ? "Any rating" : `${rating.toFixed(1)}+`}
          </label>
        ))}
      </div>

      {/* Amenities */}
      <div className="space-y-3 border-t pt-5">
        <h3 className="text-sm font-semibold">Amenities</h3>

        {amenities.map((amenity) => (
          <label
            key={amenity}
            className="flex cursor-pointer items-center gap-3 text-sm"
          >
            <input
              type="checkbox"
              className="size-4 accent-primary"
              checked={filters.amenities.includes(amenity)}
              onChange={() => toggleFilter("amenities", amenity)}
            />

            {amenity}
          </label>
        ))}
      </div>
    </aside>
  );
}
