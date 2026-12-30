"use client";

import { useState, useSyncExternalStore } from "react";
import { CalendarDays } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Label } from "@/components/ui/label";

import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";

const dateFormatter = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

function parseDate(value) {
  if (!value) return undefined;

  const date = new Date(`${value}T00:00:00`);

  return Number.isNaN(date.getTime()) ? undefined : date;
}

function formatDateValue(date) {
  if (!date) return "";

  const year = date.getFullYear();

  const month = String(date.getMonth() + 1).padStart(2, "0");

  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function subscribe(callback) {
  const media = window.matchMedia("(min-width: 768px)");

  media.addEventListener("change", callback);

  return () => media.removeEventListener("change", callback);
}

export default function StayDatePicker({ checkIn, checkOut, onChange }) {
  const [open, setOpen] = useState(false);

  const isDesktop = useSyncExternalStore(
    subscribe,
    () => window.matchMedia("(min-width: 768px)").matches,
    () => false,
  );

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const from = parseDate(checkIn);
  const to = parseDate(checkOut);

  const selected = from ? { from, to } : undefined;

  const nights =
    from && to
      ? Math.max(0, (Date.parse(checkOut) - Date.parse(checkIn)) / 86400000)
      : 0;

  function handleSelect(range) {
    onChange({
      checkIn: formatDateValue(range?.from),
      checkOut: formatDateValue(range?.to),
    });
  }

  function clearDates() {
    onChange({
      checkIn: "",
      checkOut: "",
    });
  }

  return (
    <div className="space-y-2">
      <Label htmlFor="stay-dates" className="gap-2">
        <CalendarDays className="size-4 text-primary" />
        Check-in & Check-out
      </Label>

      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          render={
            <Button
              id="stay-dates"
              type="button"
              variant="outline"
              className="w-full justify-between font-normal"
            />
          }
        >
          <span className={!from ? "text-muted-foreground" : ""}>
            {from ? dateFormatter.format(from) : "Check-in"}
          </span>

          <span className="text-muted-foreground">—</span>

          <span className={!to ? "text-muted-foreground" : ""}>
            {to ? dateFormatter.format(to) : "Check-out"}
          </span>
        </PopoverTrigger>

        <PopoverContent
          align="start"
          className="w-auto max-w-[calc(100vw-2rem)] max-h-[80dvh] overflow-y-auto p-4"
        >
          {/* Header */}
          <div className="mb-3 space-y-1">
            <h3 className="text-base font-semibold">Select your stay dates</h3>

            <p className="text-xs text-muted-foreground">
              Choose your check-in and check-out dates.
            </p>
          </div>

          {/* Calendar */}
          <Calendar
            mode="range"
            selected={selected}
            onSelect={handleSelect}
            numberOfMonths={isDesktop ? 2 : 1}
            defaultMonth={from ?? today}
            startMonth={today}
            disabled={{ before: today }}
            min={1}
            excludeDisabled
            className="rounded-lg"
          />

          {/* Footer */}
          <div className="mt-3 flex items-center justify-between gap-3 border-t pt-4">
            <div>
              <p className="text-sm font-semibold">
                {nights} {nights === 1 ? "night" : "nights"}
              </p>

              <Button
                type="button"
                variant="link"
                size="sm"
                className="h-auto p-0 text-muted-foreground"
                onClick={clearDates}
              >
                Clear dates
              </Button>
            </div>

            <Button
              type="button"
              disabled={!from || !to || nights < 1}
              onClick={() => setOpen(false)}
            >
              Done
            </Button>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}
