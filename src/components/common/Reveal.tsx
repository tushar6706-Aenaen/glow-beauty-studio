"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  as?: "div" | "li";
}

/**
 * Fades and lifts its children in once, the first time they scroll into
 * view. Falls back to always-visible if IntersectionObserver is
 * unavailable, and is inert under `prefers-reduced-motion` via the CSS in
 * globals.css (the [data-reveal] rules are wrapped in a no-preference
 * media query).
 */
export function Reveal({ children, className, delayMs = 0, as = "div" }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const Comp = as;
  return (
    <Comp
      ref={ref as never}
      data-reveal={visible ? "visible" : "pending"}
      style={visible && delayMs ? { animationDelay: `${delayMs}ms` } : undefined}
      className={cn(className)}
    >
      {children}
    </Comp>
  );
}
