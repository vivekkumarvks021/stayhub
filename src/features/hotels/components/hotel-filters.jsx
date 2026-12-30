"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Check } from "lucide-react";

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

export default function HotelFilters({
  filters,
  onChange,
  isDirty,
  hasAppliedFilters,
  onApply,
  onReset,
}) {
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
        flex min-h-0 flex-col rounded-xl border bg-card
        text-card-foreground
        lg:max-h-[calc(100dvh-15rem)]
      "
    >
      {/* Header */}
      <div className="flex shrink-0 items-center justify-between border-b p-5">
        <h2 className="text-xl font-semibold">Filters</h2>

        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="text-primary"
          onClick={onReset}
        >
          Reset
        </Button>
      </div>

      {/* Scrollable Filter Content */}
      <div
        className="
          min-h-0 space-y-6 p-5
          lg:overflow-y-auto
          lg:overscroll-y-auto
          lg:[scrollbar-gutter:stable]
        "
      >
        {/* Price Range */}
        <div className="space-y-4">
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
                placeholder="0"
                value={filters.minPrice}
                onChange={(event) => onChange("minPrice", event.target.value)}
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
                placeholder="Any"
                value={filters.maxPrice}
                onChange={(event) => onChange("maxPrice", event.target.value)}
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
      </div>

      {/* Fixed Footer */}
      <div className="shrink-0 border-t p-4">
        <Button
          type="button"
          className="w-full"
          disabled={!isDirty}
          onClick={onApply}
        >
          {!isDirty && hasAppliedFilters ? (
            <>
              <Check className="size-4" />
              Applied
            </>
          ) : (
            "Apply Filters"
          )}
        </Button>
      </div>
    </aside>
  );
}
