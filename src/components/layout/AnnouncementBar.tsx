import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function AnnouncementBar() {
  return (
    <div className="bg-espresso text-porcelain">
      <div className="mx-auto flex max-w-[1240px] items-center justify-center gap-2 px-5 py-2.5 text-center text-xs tracking-wide sm:px-8">
        <span>Appointments available this week — book your visit</span>
        <Link
          href="/booking"
          className="inline-flex items-center gap-1 font-medium text-gilt-soft underline-offset-4 hover:underline"
        >
          Book now
          <ArrowRight className="size-3" aria-hidden />
        </Link>
      </div>
    </div>
  );
}
