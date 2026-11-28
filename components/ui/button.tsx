import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-2xl text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 text-white hover:brightness-105 hover:-translate-y-0.5 shadow-[0_6px_18px_-6px_rgba(13,148,136,0.5)]",
        secondary:
          "bg-gradient-to-r from-amber-100 to-orange-100 text-amber-950 hover:from-amber-200 hover:to-orange-200 border border-amber-200/80",
        outline:
          "border border-teal-200/80 bg-white/90 text-zinc-900 hover:bg-teal-50/70 hover:border-teal-300",
        ghost: "text-zinc-700 hover:bg-teal-50/60",
      },
      size: {
        default: "h-11 px-5 py-2.5",
        sm: "h-9 rounded-xl px-3.5 text-xs",
        lg: "h-12 rounded-2xl px-6 text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
