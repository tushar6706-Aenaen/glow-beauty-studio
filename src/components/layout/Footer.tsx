import Link from "next/link";
import { Camera, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/common/Container";
import { Logo } from "@/components/common/Logo";
import { business, fullAddress } from "@/config/business";
import { footerServiceLinks, legalLinks, primaryNav } from "@/config/site";
import { buildTelUrl, buildWhatsAppUrl } from "@/lib/whatsapp";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-sand bg-porcelain">
      <Container className="grid gap-12 py-16 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-taupe">{business.tagline}</p>
          <div className="mt-6 flex items-center gap-4">
            <a
              href={business.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${business.name} on Instagram`}
              className="inline-flex size-10 items-center justify-center border border-sand text-espresso transition-colors hover:border-gilt hover:text-gilt"
            >
              <Camera className="size-4" aria-hidden />
            </a>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with us on WhatsApp"
              className="inline-flex size-10 items-center justify-center border border-sand text-espresso transition-colors hover:border-gilt hover:text-gilt"
            >
              <Phone className="size-4" aria-hidden />
            </a>
          </div>
        </div>

        <nav aria-label="Footer navigation">
          <h3 className="eyebrow">Explore</h3>
          <ul className="mt-4 space-y-3">
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm text-espresso-soft hover:text-gilt">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Services">
          <h3 className="eyebrow">Services</h3>
          <ul className="mt-4 space-y-3">
            {footerServiceLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm text-espresso-soft hover:text-gilt">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="eyebrow">Visit</h3>
          <address className="mt-4 space-y-3 text-sm not-italic text-espresso-soft">
            <p className="flex gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0 text-gilt" aria-hidden />
              <a href={business.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-gilt">
                {fullAddress}
              </a>
            </p>
            <p className="flex gap-2">
              <Phone className="mt-0.5 size-4 shrink-0 text-gilt" aria-hidden />
              <a href={buildTelUrl()} className="hover:text-gilt">
                {business.phoneDisplay}
              </a>
            </p>
          </address>
          <ul className="mt-5 space-y-1 text-xs text-taupe">
            {business.openingHours.map((h) => (
              <li key={h.day} className="flex justify-between gap-4">
                <span>{h.day}</span>
                <span>{h.hours}</span>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <div className="border-t border-sand">
        <Container className="flex flex-col items-center justify-between gap-4 py-6 text-xs text-taupe sm:flex-row">
          <p>
            © {year} {business.legalName}. All rights reserved.
          </p>
          <div className="flex gap-6">
            {legalLinks.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-gilt">
                {item.label}
              </Link>
            ))}
          </div>
        </Container>
      </div>
    </footer>
  );
}
