"use client";

import { MessageCircle, Phone, X } from "lucide-react";
import { AnchorButton, type ButtonProps } from "@/components/ui/button";
import { buildWhatsAppUrl, buildTelUrl } from "@/lib/whatsapp";
import { business } from "@/config/business";
import { cn } from "@/lib/utils";
import { useWhatsAppFallback } from "@/hooks/useWhatsAppFallback";

interface WhatsAppButtonProps extends Omit<React.ComponentProps<typeof AnchorButton>, "href"> {
  service?: string;
  message?: string;
  variant?: ButtonProps["variant"];
  showIcon?: boolean;
}

export function WhatsAppButton({
  service,
  message,
  variant = "whatsapp",
  showIcon = true,
  className,
  children,
  onClick,
  ...props
}: WhatsAppButtonProps) {
  const { showFallback, notifyClicked, dismiss } = useWhatsAppFallback();

  return (
    // `className` is applied to both the wrapper and the inner button: layout
    // classes callers pass (w-full, flex-1, shrink-0, ...) need to land on
    // this wrapper to size correctly within the caller's flex/grid context,
    // while visual classes (colors, borders, hover states) need to land on
    // the actual AnchorButton to render at all. Both are safe to duplicate —
    // each set is inert on the element it doesn't apply to.
    <span className={cn("relative inline-flex", className)}>
      <AnchorButton
        href={buildWhatsAppUrl({ service, message })}
        target="_blank"
        rel="noopener noreferrer"
        variant={variant}
        className={cn(className)}
        aria-label={service ? `Chat on WhatsApp about ${service}` : "Chat on WhatsApp"}
        onClick={(e) => {
          notifyClicked();
          onClick?.(e);
        }}
        {...props}
      >
        {showIcon && <MessageCircle className="size-4" aria-hidden />}
        {children ?? "WhatsApp Us"}
      </AnchorButton>

      {showFallback && (
        <div
          role="status"
          aria-live="polite"
          className="absolute top-full left-1/2 z-20 mt-2 w-64 -translate-x-1/2 border border-sand bg-porcelain p-4 text-left shadow-lg"
        >
          <button
            type="button"
            onClick={dismiss}
            aria-label="Dismiss"
            className="absolute top-2 right-2 text-taupe hover:text-espresso"
          >
            <X className="size-3.5" aria-hidden />
          </button>
          <p className="pr-4 text-xs leading-relaxed text-espresso-soft">
            WhatsApp didn&apos;t seem to open. No WhatsApp on this device?
          </p>
          <a
            href={buildTelUrl()}
            className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-espresso underline underline-offset-4 hover:text-gilt"
          >
            <Phone className="size-3.5" aria-hidden />
            Call us at {business.phoneDisplay}
          </a>
        </div>
      )}
    </span>
  );
}
