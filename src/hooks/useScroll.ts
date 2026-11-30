"use client";

import { useEffect, useState } from "react";

export function useScroll(threshold = 320): boolean {
  const [isPastThreshold, setIsPastThreshold] = useState(false);

  useEffect(() => {
    const updateScroll = () => setIsPastThreshold(window.scrollY > threshold);

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, [threshold]);

  return isPastThreshold;
}
