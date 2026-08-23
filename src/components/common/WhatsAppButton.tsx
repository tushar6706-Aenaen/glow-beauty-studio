import { MessageCircle } from "lucide-react";
import { AnchorButton, type ButtonProps } from "@/components/ui/button";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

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
  ...props
}: WhatsAppButtonProps) {
  return (
    <AnchorButton
      href={buildWhatsAppUrl({ service, message })}
      target="_blank"
      rel="noopener noreferrer"
      variant={variant}
      className={cn(className)}
      aria-label={service ? `Chat on WhatsApp about ${service}` : "Chat on WhatsApp"}
      {...props}
    >
      {showIcon && <MessageCircle className="size-4" aria-hidden />}
      {children ?? "WhatsApp Us"}
    </AnchorButton>
  );
}
