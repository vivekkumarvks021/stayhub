import { Plus_Jakarta_Sans, Geist_Mono } from "next/font/google";

import ThemeProvider from "@/components/providers/theme-provider";
import AccentProvider from "@/components/providers/accent-provider";
import { Toaster } from "@/components/ui/sonner";

import "./globals.css";

export const metadata = {
  title: "StayHub",
  description: "Hotel Booking and Property Management Platform",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning className="h-full">
      <body className="min-h-full flex flex-col font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <AccentProvider>
            {children}
            <Toaster
              position="top-right"
              richColors
              closeButton
              duration={4000}
            />
          </AccentProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
