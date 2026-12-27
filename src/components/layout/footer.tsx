import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import XIcon from "@/components/shared/x-icon";
import { siteConfig } from "@/lib/site";
import Logo from "./logo";

type FooterLink = { label: string; href: string };

const exploreLinks: FooterLink[] = [
  { label: "Home", href: "/" },
  { label: "Donation Requests", href: "/donation-requests" },
  { label: "Search Donors", href: "/search" },
  { label: "Funding", href: "/funding" },
];

const involvedLinks: FooterLink[] = [
  { label: "Join as a donor", href: "/register" },
  { label: "Log in", href: "/login" },
  { label: "Know your match", href: "/#match" },
  { label: "Contact us", href: "/#contact" },
];

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: FooterLink[];
}) {
  return (
    <div className="space-y-4">
      <h3 className="text-base text-white">{title}</h3>
      <ul className="space-y-2.5">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-sm text-secondary-foreground/70 transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  const phoneHref = `tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`;

  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-5">
            <Logo tone="light" />
            <p className="max-w-xs text-sm text-secondary-foreground/70">
              {siteConfig.description}
            </p>
            <a
              href={siteConfig.social.x}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow Dhomoni on X"
              className="flex size-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white hover:text-secondary"
            >
              <XIcon className="size-4" />
            </a>
          </div>

          <FooterColumn title="Explore" links={exploreLinks} />
          <FooterColumn title="Get involved" links={involvedLinks} />

          <div className="space-y-4">
            <h3 className="text-base text-white">Contact</h3>
            <ul className="space-y-3 text-sm text-secondary-foreground/70">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-rose-400" />
                <a
                  href={phoneHref}
                  className="transition-colors hover:text-white"
                >
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-rose-400" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="break-all transition-colors hover:text-white"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-rose-400" />
                <span>{siteConfig.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-sm text-secondary-foreground/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {siteConfig.copyrightYear} {siteConfig.name}. {siteConfig.tagline}
          </p>
          <p>For medical advice, please consult a healthcare professional.</p>
        </div>
      </div>
    </footer>
  );
}
