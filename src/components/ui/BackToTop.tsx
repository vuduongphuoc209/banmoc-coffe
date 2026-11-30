"use client";

import { useScroll } from "@/hooks/useScroll";

export function BackToTop() {
  const isVisible = useScroll();

  if (!isVisible) return null;

  return (
    <button
      aria-label="Lên đầu trang"
      className="back-to-top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      type="button"
    >
      ↑
    </button>
  );
}
