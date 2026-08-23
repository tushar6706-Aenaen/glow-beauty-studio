import { business } from "@/config/business";

/**
 * The site's signature device: a hairline gilt rule with a rotated running
 * label, held to the left edge of the viewport like page furniture on an
 * editorial spread. Present on every page, decorative only, desktop-only.
 */
export function EdgeMark() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed top-24 bottom-24 left-6 z-30 hidden lg:flex"
    >
      <div className="flex h-full flex-col items-center">
        <div className="w-px flex-1 bg-sand" />
        <span
          className="eyebrow my-4 whitespace-nowrap text-taupe"
          style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
        >
          {business.address.area} · {business.address.city}
        </span>
        <div className="w-px flex-1 bg-sand" />
      </div>
    </div>
  );
}
