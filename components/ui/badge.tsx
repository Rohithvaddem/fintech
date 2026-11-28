import * as React from "react";
import { cn } from "@/lib/utils";

const VARIANT_CLASSES = {
  default:
    "border-teal-200/90 bg-gradient-to-r from-emerald-50 via-teal-50 to-cyan-50 text-teal-900",
  neutral: "border-violet-200/80 bg-violet-50/80 text-violet-900",
  success:
    "border-emerald-300 bg-gradient-to-r from-emerald-50 to-lime-50 text-emerald-900",
  warning:
    "border-amber-300 bg-gradient-to-r from-amber-50 to-orange-50 text-amber-950",
  danger: "border-rose-300 bg-rose-50 text-rose-900",
} as const;

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: keyof typeof VARIANT_CLASSES;
}

export function Badge({
  className,
  variant = "default",
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium",
        VARIANT_CLASSES[variant],
        className
      )}
      {...props}
    />
  );
}
