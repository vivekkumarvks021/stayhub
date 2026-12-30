import Link from "next/link";
import { Hotel } from "lucide-react";

const footerSections = [
  {
    title: "Explore",
    links: [
      { label: "Home", href: "/" },
      { label: "Popular destinations", href: "/#destinations" },
      { label: "Featured hotels", href: "/#featured-hotels" },
      { label: "Property types", href: "/#property-types" },
    ],
  },
  {
    title: "Customer",
    links: [
      { label: "My account", href: "/account" },
      { label: "Manage bookings" },
      { label: "Help centre" },
    ],
  },
  {
    title: "Partners",
    links: [{ label: "List your property" }, { label: "Partner support" }],
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t bg-card text-card-foreground">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid grid-cols-2 gap-8 py-12 md:grid-cols-5">
          {/* Brand */}
          <div className="col-span-2 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2">
              <Hotel className="size-7 text-primary" />

              <span className="text-2xl font-bold">StayHub</span>
            </Link>

            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              Discover comfortable stays and exceptional travel experiences.
            </p>
          </div>

          {/* Footer Sections */}
          {footerSections.map((section) => (
            <div key={section.title} className="space-y-4">
              <h3 className="text-sm font-semibold">{section.title}</h3>

              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    {link.href ? (
                      <Link
                        href={link.href}
                        className="text-sm text-muted-foreground transition-colors hover:text-primary"
                      >
                        {link.label}
                      </Link>
                    ) : (
                      <span className="text-sm text-muted-foreground opacity-60">
                        {link.label}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Copyright */}
        <div className="border-t py-5">
          <p className="text-sm text-muted-foreground">
            © {currentYear} StayHub. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
