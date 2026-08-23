"use client";

import { useState } from "react";
import Link from "next/link";
import * as Dialog from "@radix-ui/react-dialog";
import { Menu, X } from "lucide-react";
import { primaryNav } from "@/config/site";
import { Logo } from "@/components/common/Logo";
import { LinkButton } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import { CallButton } from "@/components/common/CallButton";

export function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button
          type="button"
          className="inline-flex size-10 items-center justify-center border border-sand text-espresso lg:hidden"
          aria-label="Open menu"
        >
          <Menu className="size-5" aria-hidden />
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="mobile-menu-overlay fixed inset-0 z-[60] bg-espresso/40" />
        <Dialog.Content className="mobile-menu-panel fixed inset-y-0 right-0 z-[70] flex w-[86%] max-w-sm flex-col bg-ivory shadow-2xl outline-none">
          <div className="flex items-center justify-between border-b border-sand px-6 py-5">
            <Dialog.Title asChild>
              <Logo />
            </Dialog.Title>
            <Dialog.Close asChild>
              <button
                type="button"
                className="inline-flex size-10 items-center justify-center border border-sand text-espresso"
                aria-label="Close menu"
              >
                <X className="size-5" aria-hidden />
              </button>
            </Dialog.Close>
          </div>

          <nav aria-label="Mobile" className="flex flex-1 flex-col gap-1 px-6 py-8">
            {primaryNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-sand py-4 font-display text-2xl text-espresso"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-3 border-t border-sand px-6 py-6">
            <LinkButton href="/booking" onClick={() => setOpen(false)} className="w-full justify-center">
              Book Appointment
            </LinkButton>
            <div className="flex gap-3">
              <WhatsAppButton className="flex-1 justify-center" />
              <CallButton className="flex-1 justify-center" />
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
