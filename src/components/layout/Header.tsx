import Link from "next/link";
import { Logo } from "@/components/common/Logo";
import { Container } from "@/components/common/Container";
import { LinkButton } from "@/components/ui/button";
import { primaryNav } from "@/config/site";
import { MobileMenu } from "@/components/layout/MobileMenu";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-sand bg-ivory/90 backdrop-blur">
      <Container className="flex h-20 items-center justify-between">
        <Logo />

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {primaryNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm tracking-wide text-espresso-soft transition-colors hover:text-gilt"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <LinkButton href="/booking" size="sm">
            Book Appointment
          </LinkButton>
        </div>

        <MobileMenu />
      </Container>
    </header>
  );
}
