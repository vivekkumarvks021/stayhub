"use client";

import { Palette } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useAccent } from "@/components/providers/accent-provider";
import { ACCENT_COLORS } from "@/constants/theme.constants";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function AccentSwitcher() {
  const { setAccent } = useAccent();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="outline"
            size="icon"
            aria-label="Change accent color"
          />
        }
      >
        <Palette className="size-5" />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-40">
        {ACCENT_COLORS.map((accent) => (
          <DropdownMenuItem
            key={accent.value}
            onClick={() => setAccent(accent.value)}
          >
            <span
              className="size-4 rounded-full"
              style={{ backgroundColor: accent.color }}
            />

            {accent.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
