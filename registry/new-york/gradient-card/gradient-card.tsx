"use client";

import * as React from "react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type CSSVars = Record<string, string>;

const gradientVariants: Record<string, CSSVars> = {
  subtle: {
    "--gradient-opacity": "0.08",
    "--gradient-blur": "80px",
  },
  medium: {
    "--gradient-opacity": "0.15",
    "--gradient-blur": "60px",
  },
  bold: {
    "--gradient-opacity": "0.25",
    "--gradient-blur": "40px",
  },
};

export interface GradientCardProps extends React.ComponentProps<typeof Card> {
  variant?: "subtle" | "medium" | "bold";
}

export function GradientCard({
  variant = "medium",
  className,
  children,
  ...props
}: GradientCardProps) {
  const vars = gradientVariants[variant];

  const style: React.CSSProperties & CSSVars = {
    "--gc-stop-1": "var(--gradient-stop-1, oklch(0.7 0.15 250))",
    "--gc-stop-2": "var(--gradient-stop-2, oklch(0.75 0.12 300))",
    "--gc-stop-3": "var(--gradient-stop-3, oklch(0.8 0.1 350))",
    ...vars,
  };

  return (
    <Card
      className={cn("relative overflow-hidden", className)}
      style={style}
      {...props}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 80% 60% at 20% 30%, var(--gc-stop-1), transparent),
            radial-gradient(ellipse 60% 80% at 80% 70%, var(--gc-stop-2), transparent),
            radial-gradient(ellipse 70% 50% at 50% 50%, var(--gc-stop-3), transparent)
          `,
          opacity: "var(--gradient-opacity)",
          filter: "blur(var(--gradient-blur))",
        } as React.CSSProperties}
      />
      <div className="relative">{children}</div>
    </Card>
  );
}
