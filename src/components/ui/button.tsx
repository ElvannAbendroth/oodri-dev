import * as React from "react";
import { Slot, Slottable } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";
import type { icons } from "lucide-react";
import Icon from "@/components/ui/icon";

export type ButtonVariants = VariantProps<typeof buttonVariants>;

const buttonVariants = cva(
  "inline-flex gap-2 items-center justify-center whitespace-nowrap rounded-lg text-sm font-medium ring-offset-background transition-all duration-500 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        primary:
          " bg-primary bg-linear-to-r from-accent2 via-accent to-accent4 text-primary-foreground shadow-lg shadow-accent/30 hover:brightness-105 hover:shadow-xl",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        outline:
          "inline-flex items-center gap-3 border border-accent/40 bg-accent/10 text-accent2-foreground hover:border-accent/70 hover:bg-accent/20",
        outline2:
          "inline-flex items-center gap-3 border border-accent2/40 bg-accent2/10 text-accent2-foreground hover:border-accent2/70 hover:bg-accent2/20",

        outline3:
          "inline-flex items-center gap-3 border border-accent3/40 bg-accent3/10 text-accent3-foreground hover:border-accent3/70 hover:bg-accent3/20",

        ghost:
          "text-foreground bg-background/30 backdrop-blur-xl shadow-background-dark  border border-border/30 hover:bg-background/50 hover:text-foreground hover:shadow-border/10  ",
        glow: "border border-accent/70 bg-accent text-accent-foreground shadow-[0_0_12px_color-mix(in_oklab,var(--color-accent)_55%,transparent),0_0_28px_color-mix(in_oklab,var(--color-accent)_30%,transparent)] hover:border-accent hover:bg-accent/90 hover:shadow-[0_0_18px_color-mix(in_oklab,var(--color-accent)_70%,transparent),0_0_38px_color-mix(in_oklab,var(--color-accent)_40%,transparent)]",
        accent:
          "border border-border/30 bg-accent hover:bg-accent/70 px-6 py-4 h-auto backdrop-blur-xl hover:border-accent/40 text-accent-foreground",
        accent2:
          "border border-border/30 bg-accent2 hover:bg-accent2/70 px-6 py-4 h-auto typo-cta backdrop-blur-xl hover:border-accent2/40 text-accent2-foreground",
        accent3:
          "border border-border/30 bg-accent3 hover:bg-accent3/70 px-6 py-4 h-auto typo-cta backdrop-blur-xl hover:border-accent/40 text-accent3-foreground",
        link: "text-accent hover:text-accent/80 text-sm underline underline-offset-4 p-0 h-auto",
        pill: "text-foreground/70 typo-card-body text-xs hover:text-foreground/70 hover:bg-background/80 bg-background/30 py-1 px-3 h-auto backdrop-blur-lg",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        icon: "inline-flex items-center gap-3 text-foreground/80 hover:text-foreground/100",
      },
      size: {
        default: "h-10 px-4 py-2",
        xs: "gap-1.5 h-7 rounded-full px-2 text-xs",
        sm: "gap-1.5 h-9 px-3",
        lg: "h-11  px-8",
        xl: "h-14 rounded-2xl px-8 text-lg",
        icon: "h-8 w-8",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  icon?: keyof typeof icons;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, variant, size, asChild = false, children, icon, ...props },
    ref,
  ) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}>
        {icon && <Icon name={icon} size={16} />}
        <Slottable>{children}</Slottable>
      </Comp>
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
