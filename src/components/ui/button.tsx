"use client";

import { Slot } from "@radix-ui/react-slot";
import type { ComponentProps } from "react";

type ButtonProps = ComponentProps<"button"> & {
  asChild?: boolean;
  variant?: "primary" | "outline" | "ghost" | "warm";
  size?: "default" | "icon";
};

// Composição Radix: links continuam sendo links; ações continuam sendo botões nativos.
export function Button({ asChild = false, variant = "primary", size = "default", className = "", type, ...props }: ButtonProps) {
  const Component = asChild ? Slot : "button";
  return <Component
    data-slot="button"
    className={`ui-button ui-button--${variant} ui-button--${size}${size === "icon" ? " icon-button" : ""} ${className}`.trim()}
    {...(!asChild ? { type: type ?? "button" } : {})}
    {...props}
  />;
}
