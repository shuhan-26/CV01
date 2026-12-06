import type { HTMLAttributes } from "react";

type CardElementProps = HTMLAttributes<HTMLDivElement>;

export function Card({ className, ...props }: CardElementProps) {
  return (
    <div
      data-slot="card"
      className={["ui-card", className].filter(Boolean).join(" ")}
      {...props}
    />
  );
}

export function CardHeader({ className, ...props }: CardElementProps) {
  return (
    <div
      data-slot="card-header"
      className={["ui-card-header", className].filter(Boolean).join(" ")}
      {...props}
    />
  );
}

export function CardContent({ className, ...props }: CardElementProps) {
  return (
    <div
      data-slot="card-content"
      className={["ui-card-content", className].filter(Boolean).join(" ")}
      {...props}
    />
  );
}
