import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type { ButtonHTMLAttributes, ReactNode, Ref } from "react";

import { cn } from "@/lib/utils";

/**
 * Variantes visuales del botón. Todas incluyen el "glow dual": un halo
 * gradiente cyan→coral (`::before`) que aparece y se expande (opacity + scale,
 * solo compositor) al hacer hover/focus; al pulsar el botón se hunde a 0.98.
 */
export const buttonVariants = cva(
  [
    "group relative isolate inline-flex shrink-0 items-center justify-center gap-2",
    "rounded-full font-display font-medium whitespace-nowrap select-none",
    "transition-[transform,background-color,color,border-color] duration-300",
    "active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50",
    "motion-reduce:active:scale-100",
    // Glow dual (detrás del botón gracias a `isolate` + z-index negativo).
    "before:absolute before:-inset-0.5 before:-z-10 before:rounded-[inherit]",
    "before:bg-grad-dual before:scale-90 before:opacity-0 before:blur-lg before:transition-[opacity,transform] before:duration-300",
    "hover:before:scale-[1.12] hover:before:opacity-60 focus-visible:before:scale-[1.12] focus-visible:before:opacity-60",
    "motion-reduce:before:scale-100 motion-reduce:before:transition-opacity",
    "[&_svg]:size-[1.15em] [&_svg]:shrink-0",
  ],
  {
    variants: {
      variant: {
        primary: "bg-grad-dual text-bg-base hover:before:opacity-70",
        secondary:
          "border border-border bg-surface text-fg-primary hover:bg-white/10",
        ghost: "text-fg-secondary hover:bg-surface hover:text-fg-primary",
        outline:
          "border border-white/20 text-fg-primary hover:border-transparent hover:bg-bg-base",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-6 text-sm",
        lg: "h-14 px-8 text-base",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

/** Props de {@link Button}: atributos nativos de `<button>` + variantes. */
export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /**
   * Renderiza el hijo (p. ej. `<Link>` o `<a>`) en vez de `<button>`,
   * heredando estilos. Con `asChild` los iconos van dentro del hijo
   * (`leftIcon`/`rightIcon` se ignoran).
   */
  asChild?: boolean;
  /** Icono (lucide) antes del texto. */
  leftIcon?: ReactNode;
  /** Icono (lucide) después del texto. */
  rightIcon?: ReactNode;
  ref?: Ref<HTMLButtonElement>;
}

/**
 * Botón del sistema de diseño.
 *
 * @example
 * <Button leftIcon={<Download />}>{t("downloadCv")}</Button>
 * <Button asChild variant="outline"><Link href="/art">{t("art")}</Link></Button>
 */
export function Button({
  className,
  variant,
  size,
  asChild = false,
  leftIcon,
  rightIcon,
  children,
  type = "button",
  ref,
  ...props
}: ButtonProps) {
  const classes = cn(buttonVariants({ variant, size }), className);

  if (asChild) {
    return (
      <Slot className={classes} ref={ref} {...props}>
        {children}
      </Slot>
    );
  }

  return (
    <button ref={ref} type={type} className={classes} {...props}>
      {leftIcon}
      {children}
      {rightIcon}
    </button>
  );
}
