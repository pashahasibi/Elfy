import * as React from "react";
import { cn } from "@/lib/utils/cn";

export function Input({
  className,
  type = "text",
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      type={type}
      className={cn(
        // text-base op mobiel voorkomt dat iOS inzoomt bij focus.
        "h-11 w-full rounded-lg border border-border-strong bg-surface px-3 text-base text-foreground placeholder:text-muted sm:text-sm",
        "disabled:cursor-not-allowed disabled:bg-muted-surface",
        className,
      )}
      {...props}
    />
  );
}
