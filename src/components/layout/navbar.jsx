import Link from "next/link";
import { Hotel } from "lucide-react";

import { auth } from "@/auth";

import ThemeSwitcher from "@/components/common/theme-switcher";
import AccentSwitcher from "@/components/common/accent-switcher";
import UserMenu from "@/features/auth/components/user-menu";

import { buttonVariants } from "@/components/ui/button";

export default async function Navbar() {
  const session = await auth();

  const user = session?.user;

  return (
    <header className="sticky top-0 z-50 border-b bg-background">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 md:px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Hotel className="size-7 text-primary" />

          <span className="text-2xl font-bold tracking-tight">StayHub</span>
        </Link>

        {/* Right Section */}
        <div className="flex items-center gap-2">
          {/* Theme Controls */}
          <AccentSwitcher />
          <ThemeSwitcher />

          <div className="mx-1 h-6 border-l" />

          {/* Authentication */}
          {user ? (
            <UserMenu user={user} />
          ) : (
            <>
              <Link
                href="/login"
                className={buttonVariants({
                  variant: "outline",
                })}
              >
                Sign in
              </Link>

              <Link
                href="/register"
                className={buttonVariants({
                  variant: "default",
                })}
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
