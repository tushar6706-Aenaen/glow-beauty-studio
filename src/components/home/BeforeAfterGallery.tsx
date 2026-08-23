"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import * as Tabs from "@radix-ui/react-tabs";
import { MoveHorizontal } from "lucide-react";
import { beforeAfterCategories, beforeAfterItems } from "@/data/before-after";
import { cn } from "@/lib/utils";

export function BeforeAfterGallery() {
  const [active, setActive] = useState(beforeAfterCategories[0].value);
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const item = beforeAfterItems.find((i) => i.category === active) ?? beforeAfterItems[0];

  const updateFromClientX = useCallback((clientX: number) => {
    const node = containerRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, pct)));
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    draggingRef.current = true;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };
  const onPointerUp = () => {
    draggingRef.current = false;
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") setPosition((p) => Math.max(0, p - 5));
    if (e.key === "ArrowRight") setPosition((p) => Math.min(100, p + 5));
    if (e.key === "Home") setPosition(0);
    if (e.key === "End") setPosition(100);
  };

  return (
    <div>
      <Tabs.Root
        value={active}
        onValueChange={(v) => {
          setActive(v as typeof active);
          setPosition(50);
        }}
      >
        <Tabs.List aria-label="Before and after category" className="flex flex-wrap gap-2">
          {beforeAfterCategories.map((cat) => (
            <Tabs.Trigger
              key={cat.value}
              value={cat.value}
              className={cn(
                "border px-4 py-2 text-sm tracking-wide transition-colors",
                "border-sand text-taupe hover:border-gilt-soft",
                "data-[state=active]:border-espresso data-[state=active]:text-espresso",
              )}
            >
              {cat.label}
            </Tabs.Trigger>
          ))}
        </Tabs.List>
      </Tabs.Root>

      <div className="mx-auto mt-8 max-w-xl">
        <p className="mb-3 text-center font-display text-lg text-espresso">{item.label}</p>
        <div
          ref={containerRef}
          className="relative aspect-[4/5] w-full touch-none overflow-hidden bg-sand select-none"
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
        >
          <Image
            src={item.after.src}
            alt={item.after.alt}
            fill
            sizes="(min-width: 640px) 576px, 92vw"
            className="object-cover"
            draggable={false}
          />
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          >
            <Image
              src={item.before.src}
              alt={item.before.alt}
              fill
              sizes="(min-width: 640px) 576px, 92vw"
              className="object-cover"
              draggable={false}
            />
          </div>

          <span className="pointer-events-none absolute top-3 left-3 border border-ivory/60 bg-espresso/70 px-2 py-1 text-[10px] tracking-widest text-ivory uppercase">
            Before
          </span>
          <span className="pointer-events-none absolute top-3 right-3 border border-ivory/60 bg-espresso/70 px-2 py-1 text-[10px] tracking-widest text-ivory uppercase">
            After
          </span>

          <div className="absolute inset-y-0 w-px bg-ivory" style={{ left: `${position}%` }}>
            <button
              type="button"
              role="slider"
              aria-label={`Reveal ${item.label} before and after, currently ${Math.round(position)} percent`}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(position)}
              onPointerDown={onPointerDown}
              onKeyDown={onKeyDown}
              className="absolute top-1/2 left-1/2 flex size-10 -translate-x-1/2 -translate-y-1/2 cursor-grab items-center justify-center rounded-full border border-gilt bg-ivory text-espresso active:cursor-grabbing"
            >
              <MoveHorizontal className="size-4" aria-hidden />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
