import type { ReactNode } from "react";
import { Container } from "./Container";

type SectionProps = {
  children: ReactNode;
  className?: string;
  containerClassName?: string;
  id?: string;
  background?: "default" | "soft" | "white";
};

export function Section({
  children,
  className = "",
  containerClassName = "",
  id,
  background = "default",
}: SectionProps) {
  const backgroundClass = {
    default: "section-default",
    soft: "section-soft",
    white: "section-white",
  }[background];

  return (
    <section
      id={id}
      className={`section ${backgroundClass} ${className}`.trim()}
    >
      <Container className={containerClassName}>
        {children}
      </Container>
    </section>
  );
}