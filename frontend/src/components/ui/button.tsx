// frontend/src/components/ui/button.tsx
import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { twMerge } from 'tailwind-merge';

const buttonVariants = cva(
  'inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'bg-primary text-white hover:bg-emerald-600 focus-visible:ring-primary',
        secondary: 'bg-secondary text-white hover:bg-amber-600 focus-visible:ring-secondary',
        destructive: 'bg-accent text-white hover:bg-red-600 focus-visible:ring-accent',
        outline: 'border border-primary text-primary bg-transparent hover:bg-primary hover:text-white focus-visible:ring-primary',
        ghost: 'hover:bg-gray-100 hover:text-dark focus-visible:ring-primary',
        link: 'text-primary underline-offset-4 hover:underline focus-visible:ring-primary',
      },
      size: {
        default: 'h-10 px-4 py-2',
        sm: 'h-9 px-3',
        lg: 'h-11 px-8',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    // If asChild is true, we assume the child is a slot for the button,
    // and we don't render a button element ourselves.
    const Comp = asChild ? 'span' : 'button';
    return (
      <Comp
        // Fix: Pass variant and size to buttonVariants, and then spread the rest of the props.
        className={twMerge(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = 'Button';

export { Button, buttonVariants };