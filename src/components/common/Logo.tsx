import Link from "next/link";
import { business } from "@/config/business";
import { cn } from "@/lib/utils";

export function Logo({ className, dark }: { className?: string; dark?: boolean }) {
  return (
    <Link
      href="/"
      className={cn(
        "font-display text-2xl tracking-tight",
        dark ? "text-porcelain" : "text-espresso",
        className,
      )}
    >
      {business.name}
    </Link>
  );
}
