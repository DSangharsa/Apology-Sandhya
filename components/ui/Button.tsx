import { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary";
};

export function Button({
  className,
  variant = "primary",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "rounded-full px-6 py-3 text-sm font-medium tracking-wide transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-pink-soft)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg-0)]",
        variant === "primary"
          ? "bg-[linear-gradient(135deg,var(--color-purple-1),var(--color-pink-1))] text-white shadow-[0_8px_30px_rgba(109,74,255,0.35)] hover:brightness-110"
          : "border border-[var(--color-border)] bg-[rgba(255,255,255,0.04)] text-[var(--color-text-1)] hover:bg-[rgba(255,255,255,0.08)]",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
