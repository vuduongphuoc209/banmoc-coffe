"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { GalleryItem } from "@/types/gallery";

export function GalleryLightbox({
  item,
  onClose,
  returnFocus,
}: {
  item: GalleryItem;
  onClose: () => void;
  returnFocus: () => void;
}) {
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "Tab") {
        event.preventDefault();
        closeButton.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      returnFocus();
    };
  }, [onClose, returnFocus]);

  if (!item.src) return null;

  return (
    <div
      aria-label={item.alt}
      aria-modal="true"
      className="lightbox"
      onClick={onClose}
      role="dialog"
    >
      <button
        aria-label="Đóng ảnh"
        className="lightbox__close"
        onClick={onClose}
        ref={closeButton}
        type="button"
      >
        ×
      </button>
      <div className="lightbox__image" onClick={(event) => event.stopPropagation()}>
        <Image src={item.src} alt={item.alt} fill sizes="90vw" />
      </div>
      <p>{item.alt}</p>
    </div>
  );
}
