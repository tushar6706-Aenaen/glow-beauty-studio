import { cn } from "@/lib/utils";
import { Eyebrow } from "@/components/common/Eyebrow";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  as?: "h1" | "h2" | "h3";
  id?: string;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  as: Heading = "h2",
  id,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && (
        <Eyebrow className={cn(align === "center" && "justify-center")}>{eyebrow}</Eyebrow>
      )}
      <Heading
        id={id}
        className="mt-4 font-display text-[clamp(1.9rem,4vw,3rem)] leading-[1.08] tracking-tight text-espresso"
      >
        {title}
      </Heading>
      {description && (
        <p className="mt-4 text-[1.0625rem] leading-relaxed text-taupe">{description}</p>
      )}
    </div>
  );
}
