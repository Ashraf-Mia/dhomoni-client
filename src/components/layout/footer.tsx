import Link from "next/link";
import { Droplet } from "lucide-react";

// Useful links shown in the footer
const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Donation Requests", href: "/donation-requests" },
  { label: "Search Donors", href: "/search" },
  { label: "Funding", href: "/funding" },
];

// Account related links
const accountLinks = [
  { label: "Log in", href: "/login" },
  { label: "Register", href: "/register" },
  { label: "Dashboard", href: "/dashboard" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        {/* Brand section */}
        <div className="space-y-4">
          <Link
            href="/"
            className="flex items-center gap-2 font-heading text-2xl font-semibold"
          >
            <Droplet className="size-6 fill-primary text-primary" />
            Dhomoni
          </Link>

          <p className="max-w-sm text-sm leading-relaxed text-secondary-foreground/70">
            Dhomoni connects blood donors with people in need across Bangladesh.
            One donation can help save up to three lives.
          </p>

          {/* Link to X with the new X logo */}
          <Link
            href="https://x.com"
            target="_blank"
            rel="noreferrer"
            aria-label="Dhomoni on X"
            className="inline-flex size-9 items-center justify-center rounded-lg bg-secondary-foreground/10 text-secondary-foreground transition-colors hover:bg-primary"
          >
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
              className="size-4"
            >
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </Link>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="text-base">Quick Links</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-secondary-foreground/70 transition-colors hover:text-secondary-foreground"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Account links */}
        <div>
          <h3 className="text-base">Account</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {accountLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-secondary-foreground/70 transition-colors hover:text-secondary-foreground"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom copyright bar */}
      <div className="border-t border-secondary-foreground/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-sm text-secondary-foreground/60 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>© {year} Dhomoni. All rights reserved.</p>
          <p>Donate blood, save lives.</p>
        </div>
      </div>
    </footer>
  );
}
