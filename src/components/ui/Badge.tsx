import type { ReactNode } from "react";

export function Badge({
  children,
  tone = "sample",
  className = "",
}: {
  children: ReactNode;
  tone?: "sample" | "active" | "muted";
  className?: string;
}) {
  return (
    <span className={`badge badge--${tone} ${className}`.trim()}>
      {children}
    </span>
  );
}
