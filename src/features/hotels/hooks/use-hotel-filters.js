"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";

const defaultFilters = {
  minPrice: "0",
  maxPrice: "",
  propertyTypes: [],
  amenities: [],
  rating: 0,
};

export const sortOptions = [
  { label: "Recommended", value: "recommended" },
  { label: "Price: Low to High", value: "price_asc" },
  { label: "Price: High to Low", value: "price_desc" },
  { label: "Top Rated", value: "rating_desc" },
];

function readPrice(value, fallback) {
  if (value === null || value === "") {
    return fallback;
  }

  const amount = Number(value);

  return Number.isFinite(amount) && amount >= 0 ? String(amount) : fallback;
}

function readFilters(params) {
  const rating = Number(params.get("rating") ?? 0);

  return {
    minPrice: readPrice(params.get("minPrice"), "0"),

    maxPrice: readPrice(params.get("maxPrice"), ""),

    propertyTypes: (params.get("propertyType") ?? "")
      .split(",")
      .filter((type) =>
        ["hotel", "resort", "villa", "apartment"].includes(type),
      ),

    amenities: (params.get("amenities") ?? "").split(",").filter(Boolean),

    rating: [0, 4, 4.5, 4.8].includes(rating) ? rating : 0,
  };
}

export default function useHotelFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Applied filters: URL is the source of truth.
  const appliedFilters = readFilters(searchParams);

  const filterKey = JSON.stringify(appliedFilters);

  // Draft filters: temporary user selections.
  const [draftState, setDraftState] = useState({
    key: filterKey,
    values: appliedFilters,
  });

  const filters =
    draftState.key === filterKey ? draftState.values : appliedFilters;
  const isDirty = JSON.stringify(filters) !== JSON.stringify(appliedFilters);

  const hasAppliedFilters =
    JSON.stringify(appliedFilters) !== JSON.stringify(defaultFilters);

  const requestedSort = searchParams.get("sort");

  const sortBy = sortOptions.some((option) => option.value === requestedSort)
    ? requestedSort
    : "recommended";

  function updateFilter(key, value) {
    setDraftState((prev) => ({
      key: filterKey,

      values: {
        ...(prev.key === filterKey ? prev.values : appliedFilters),

        [key]: value,
      },
    }));
  }

  function navigate(params) {
    params.delete("page");

    const query = params.toString();

    router.replace(query ? `/hotels?${query}` : "/hotels", { scroll: false });
  }

  function writeFilters(values) {
    const params = new URLSearchParams(searchParams.toString());

    const entries = {
      minPrice: Number(values.minPrice) > 0 ? values.minPrice : "",

      maxPrice: values.maxPrice,
      propertyType: values.propertyTypes.join(","),
      amenities: values.amenities.join(","),
      rating: values.rating || "",
    };

    Object.entries(entries).forEach(([key, value]) => {
      if (value !== "") {
        params.set(key, String(value));
      } else {
        params.delete(key);
      }
    });

    navigate(params);
  }

  function applyFilters() {
    const minPrice = Number(filters.minPrice || 0);

    const maxPrice =
      filters.maxPrice === "" ? Infinity : Number(filters.maxPrice);

    if (minPrice < 0 || maxPrice < minPrice) {
      toast.error("Please enter a valid price range");
      return;
    }

    writeFilters(filters);
  }

  function resetFilters() {
    setDraftState({
      key: filterKey,
      values: defaultFilters,
    });

    writeFilters(defaultFilters);
  }

  function updateSort(value) {
    const params = new URLSearchParams(searchParams.toString());

    if (value === "recommended") {
      params.delete("sort");
    } else {
      params.set("sort", value);
    }

    navigate(params);
  }

  return {
    filters,
    appliedFilters,
    sortBy,
    isDirty,
    hasAppliedFilters,
    updateFilter,
    applyFilters,
    resetFilters,
    updateSort,
    searchQuery: searchParams.toString(),
  };
}
