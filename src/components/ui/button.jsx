import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "bg-[#0a2463] text-white shadow-md hover:bg-[#133b6c] hover:-translate-y-0.5",
        gold:
          "bg-gradient-to-r from-[#d4af37] via-[#f0d283] to-[#c19a5b] text-[#051533] font-bold shadow-[0_8px_24px_rgba(212,175,55,0.35)] hover:shadow-[0_12px_30px_rgba(212,175,55,0.5)] hover:-translate-y-0.5",
        outline:
          "border border-white/35 bg-white/10 text-white backdrop-blur-md hover:bg-white/20 hover:border-[#ffd700]/60 hover:-translate-y-0.5",
        secondary:
          "bg-slate-100 text-[#0a2463] border border-slate-200 hover:bg-slate-200",
        ghost: "hover:bg-slate-100 text-[#0a2463]",
      },
      size: {
        default: "h-11 px-6 py-2.5",
        sm: "h-9 px-4 text-xs",
        lg: "h-12 px-7 py-3 text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

const Button = React.forwardRef(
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

export { Button };
