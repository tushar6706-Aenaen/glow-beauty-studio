import { Phone } from "lucide-react";
import { AnchorButton, type ButtonProps } from "@/components/ui/button";
import { buildTelUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

interface CallButtonProps extends Omit<React.ComponentProps<typeof AnchorButton>, "href"> {
  variant?: ButtonProps["variant"];
  showIcon?: boolean;
}

export function CallButton({
  variant = "outline",
  showIcon = true,
  className,
  children,
  ...props
}: CallButtonProps) {
  return (
    <AnchorButton
      href={buildTelUrl()}
      variant={variant}
      className={cn(className)}
      aria-label="Call the salon"
      {...props}
    >
      {showIcon && <Phone className="size-4" aria-hidden />}
      {children ?? "Call Us"}
    </AnchorButton>
  );
}
