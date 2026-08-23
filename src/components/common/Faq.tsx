"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import type { FaqItem } from "@/types";

interface FaqProps {
  items: FaqItem[];
  contained?: boolean;
}

export function Faq({ items, contained = true }: FaqProps) {
  const body = (
    <>
      <SectionHeading
        id="faq-heading"
        eyebrow="Good to know"
        title="Frequently asked questions"
        align="center"
        className="mx-auto"
      />

      <Accordion.Root type="single" collapsible className="mx-auto mt-12 max-w-2xl">
        {items.map((item, i) => (
          <Accordion.Item
            key={item.question}
            value={`item-${i}`}
            className="border-b border-sand"
          >
            <Accordion.Header>
              <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 py-5 text-left font-display text-lg text-espresso">
                {item.question}
                <Plus className="size-4 shrink-0 text-gilt transition-transform duration-200 group-data-[state=open]:rotate-45" aria-hidden />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="overflow-hidden text-sm leading-relaxed text-taupe data-[state=closed]:animate-none data-[state=open]:pb-5">
              {item.answer}
            </Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </>
  );

  if (!contained) return body;

  return (
    <section className="py-20 lg:py-28" aria-labelledby="faq-heading">
      <Container>{body}</Container>
    </section>
  );
}
