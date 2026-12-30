"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import {
  MapPin,
  CalendarDays,
  Users,
  ChevronDown,
  Search,
  Plus,
  Minus,
} from "lucide-react";

import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";

export default function HotelSearchForm({
  initialValues = {},
  compact = false,
}) {
  const router = useRouter();

  const [destination, setDestination] = useState(
    initialValues.destination ?? "",
  );

  const [checkIn, setCheckIn] = useState(initialValues.checkIn ?? "");

  const [checkOut, setCheckOut] = useState(initialValues.checkOut ?? "");

  const [guests, setGuests] = useState({
    adults: initialValues.adults ?? 2,
    children: initialValues.children ?? 0,
    rooms: initialValues.rooms ?? 1,
  });

  function updateGuests(field, amount, min, max) {
    setGuests((prev) => ({
      ...prev,
      [field]: Math.min(max, Math.max(min, prev[field] + amount)),
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!destination.trim()) {
      toast.error("Please enter your destination");
      return;
    }

    if (!checkIn || !checkOut) {
      toast.error("Please select check-in and check-out dates");
      return;
    }

    if (checkOut <= checkIn) {
      toast.error("Check-out must be after check-in");
      return;
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (new Date(`${checkIn}T00:00:00`) < today) {
      toast.error("Check-in cannot be in the past");
      return;
    }

    const params = new URLSearchParams({
      destination: destination.trim(),
      checkIn,
      checkOut,
      adults: String(guests.adults),
      children: String(guests.children),
      rooms: String(guests.rooms),
    });

    router.push(`/hotels?${params.toString()}`);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`grid items-end gap-4 rounded-xl border bg-card p-4
        lg:grid-cols-[1.5fr_1fr_1fr_1.4fr_auto]
        ${compact ? "shadow-sm" : "shadow-lg"}`}
    >
      {/* Destination */}
      <div className="space-y-2">
        <Label htmlFor="destination" className="gap-2">
          <MapPin className="size-4 text-primary" />
          Destination
        </Label>

        <Input
          id="destination"
          name="destination"
          placeholder="Where are you going?"
          value={destination}
          onChange={(event) => setDestination(event.target.value)}
          required
        />
      </div>

      {/* Check-in */}
      <div className="space-y-2">
        <Label htmlFor="check-in" className="gap-2">
          <CalendarDays className="size-4 text-primary" />
          Check-in
        </Label>

        <Input
          id="check-in"
          name="checkIn"
          type="date"
          value={checkIn}
          onChange={(event) => {
            const value = event.target.value;

            setCheckIn(value);

            if (checkOut <= value) {
              setCheckOut("");
            }
          }}
          required
        />
      </div>

      {/* Check-out */}
      <div className="space-y-2">
        <Label htmlFor="check-out" className="gap-2">
          <CalendarDays className="size-4 text-primary" />
          Check-out
        </Label>

        <Input
          id="check-out"
          name="checkOut"
          type="date"
          min={checkIn || undefined}
          value={checkOut}
          onChange={(event) => setCheckOut(event.target.value)}
          required
        />
      </div>

      {/* Guests & Rooms */}
      <div className="space-y-2">
        <Label htmlFor="guests-and-rooms" className="gap-2">
          <Users className="size-4 text-primary" />
          Guests & rooms
        </Label>

        <Popover>
          <PopoverTrigger
            render={
              <Button
                id="guests-and-rooms"
                type="button"
                variant="outline"
                className="w-full justify-between"
              />
            }
          >
            <span>
              {guests.adults + guests.children} Guests · {guests.rooms}{" "}
              {guests.rooms === 1 ? "Room" : "Rooms"}
            </span>

            <ChevronDown className="size-4" />
          </PopoverTrigger>

          <PopoverContent align="start" className="w-72">
            <div className="space-y-5">
              <GuestCounter
                label="Adults"
                description="Age 18 and above"
                value={guests.adults}
                min={1}
                max={10}
                onChange={(amount) => updateGuests("adults", amount, 1, 10)}
              />

              <GuestCounter
                label="Children"
                description="Below 18 years"
                value={guests.children}
                min={0}
                max={10}
                onChange={(amount) => updateGuests("children", amount, 0, 10)}
              />

              <GuestCounter
                label="Rooms"
                value={guests.rooms}
                min={1}
                max={10}
                onChange={(amount) => updateGuests("rooms", amount, 1, 10)}
              />
            </div>
          </PopoverContent>
        </Popover>
      </div>

      {/* Search */}
      <Button type="submit" className="w-full lg:w-auto">
        <Search className="size-4" />

        {compact ? "Search" : "Search Hotels"}
      </Button>
    </form>
  );
}

function GuestCounter({ label, description, value, min, max, onChange }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div>
        <p className="font-medium">{label}</p>

        {description && (
          <p className="text-xs text-muted-foreground">{description}</p>
        )}
      </div>

      <div className="flex items-center gap-3">
        <Button
          type="button"
          size="icon"
          variant="outline"
          aria-label={`Decrease ${label}`}
          disabled={value <= min}
          onClick={() => onChange(-1)}
        >
          <Minus className="size-4" />
        </Button>

        <span className="w-5 text-center">{value}</span>

        <Button
          type="button"
          size="icon"
          variant="outline"
          aria-label={`Increase ${label}`}
          disabled={value >= max}
          onClick={() => onChange(1)}
        >
          <Plus className="size-4" />
        </Button>
      </div>
    </div>
  );
}
