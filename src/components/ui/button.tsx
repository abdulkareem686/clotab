import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

import { cn } from "@/lib/utils";

type Variant = "primary" | "dark" | "outline" | "soft" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "group relative inline-flex select-none items-center justify-center gap-2 rounded-pill font-semibold tracking-[-0.01em] transition-[transform,background-color,box-shadow,color] duration-300 ease-brand disabled:pointer-events-none disabled:opacity-55";

const variants: Record<Variant, string> = {
  primary:
    "bg-brand-green text-brand-black shadow-[0_14px_34px_-16px_rgba(6,254,36,0.95)] hover:-translate-y-0.5 hover:bg-[#05ec21] hover:shadow-[0_20px_44px_-18px_rgba(6,254,36,1)] active:translate-y-0",
  dark:
    "bg-brand-black text-brand-white hover:-translate-y-0.5 hover:bg-[#161618] hover:shadow-lift active:translate-y-0",
  outline:
    "border border-brand-black/15 bg-transparent text-brand-black hover:-translate-y-0.5 hover:border-brand-black/35 hover:bg-white",
  soft:
    "bg-brand-lavender/55 text-brand-black hover:-translate-y-0.5 hover:bg-brand-lavender/80",
  ghost: "text-brand-black hover:text-brand-deep-green",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-4 text-[0.86rem]",
  md: "h-12 px-6 text-[0.94rem]",
  lg: "h-14 px-7 text-[1rem]",
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  withArrow?: boolean;
  className?: string;
  children?: ReactNode;
}

type ButtonProps = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & {
    href?: never;
  };

type LinkProps = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children" | "href"> & {
    href: string;
    external?: boolean;
  };

function Inner({ children, withArrow }: { children: ReactNode; withArrow?: boolean }) {
  return (
    <>
      <span>{children}</span>
      {withArrow ? (
        <ArrowUpRight
          aria-hidden="true"
          className="h-4 w-4 transition-transform duration-300 ease-brand group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          strokeWidth={2.4}
        />
      ) : null}
    </>
  );
}

export function Button(props: ButtonProps | LinkProps) {
  const {
    variant = "primary",
    size = "md",
    withArrow = false,
    className,
    children,
  } = props;

  const classes = cn(base, variants[variant], sizes[size], className);

  if ("href" in props && props.href) {
    const {
      href,
      external,
      variant: _v,
      size: _s,
      withArrow: _a,
      className: _c,
      children: _ch,
      ...rest
    } = props as LinkProps;
    const isExternal = external ?? /^(https?:|mailto:|tel:)/.test(href);

    return (
      <a
        href={href}
        className={classes}
        {...(isExternal
          ? { target: href.startsWith("http") ? "_blank" : undefined, rel: "noopener noreferrer" }
          : {})}
        {...rest}
      >
        <Inner withArrow={withArrow}>{children}</Inner>
      </a>
    );
  }

  const {
    variant: _v,
    size: _s,
    withArrow: _a,
    className: _c,
    children: _ch,
    ...rest
  } = props as ButtonProps;

  return (
    <button type="button" className={classes} {...rest}>
      <Inner withArrow={withArrow}>{children}</Inner>
    </button>
  );
}
