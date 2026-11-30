import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";

type SectionWrapperProps = {
  children: ReactNode;
  className?: string;
  tone?: "paper" | "surface" | "dark";
  id?: string;
};

export function SectionWrapper({
  children,
  className = "",
  tone = "paper",
  id,
}: SectionWrapperProps) {
  return (
    <section
      className={`section-wrapper section-wrapper--${tone} ${className}`.trim()}
      id={id}
    >
      <Container>{children}</Container>
    </section>
  );
}
