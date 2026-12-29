"use client";

import { createContext, useContext, useEffect } from "react";

import { ACCENT_COLORS, DEFAULT_ACCENT } from "@/constants/theme.constants";

const AccentContext = createContext(null);

const STORAGE_KEY = "stayhub-accent";

function validateAccent(value) {
  return ACCENT_COLORS.some((accent) => accent.value === value)
    ? value
    : DEFAULT_ACCENT;
}

export default function AccentProvider({ children }) {
  useEffect(() => {
    const savedAccent = localStorage.getItem(STORAGE_KEY);

    document.documentElement.dataset.accent = validateAccent(savedAccent);
  }, []);

  const setAccent = (value) => {
    const accent = validateAccent(value);

    document.documentElement.dataset.accent = accent;

    localStorage.setItem(STORAGE_KEY, accent);
  };

  return (
    <AccentContext.Provider value={{ setAccent }}>
      {children}
    </AccentContext.Provider>
  );
}

export function useAccent() {
  const context = useContext(AccentContext);

  if (!context) {
    throw new Error("useAccent must be used within AccentProvider");
  }

  return context;
}
