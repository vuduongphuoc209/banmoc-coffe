"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { GalleryLightbox } from "@/components/gallery/GalleryLightbox";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import type { GalleryItem } from "@/types/gallery";

export function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);
  const activeTrigger = useRef<HTMLButtonElement>(null);
  const closeLightbox = useCallback(() => setActiveItem(null), []);
  const returnFocus = useCallback(() => activeTrigger.current?.focus(), []);

  return (
    <>
      <div className="gallery-grid">
        {items.map((item, index) => (
          item.src ? (
            <button
              aria-label={`Xem ảnh: ${item.alt}`}
              className={`gallery-grid__item gallery-grid__item--${(index % 6) + 1}`}
              key={item.id}
              onClick={(event) => {
                activeTrigger.current = event.currentTarget;
                setActiveItem(item);
              }}
              type="button"
            >
              <Image
                alt={item.alt}
                fill
                sizes="(max-width: 760px) 50vw, 33vw"
                src={item.src}
              />
            </button>
          ) : (
            <div
              className={`gallery-grid__item gallery-grid__item--${(index % 6) + 1}`}
              key={item.id}
            >
              <ImagePlaceholder
                className="gallery-grid__placeholder"
                label={item.label}
              />
            </div>
          )
        ))}
      </div>
      {activeItem && (
        <GalleryLightbox
          item={activeItem}
          onClose={closeLightbox}
          returnFocus={returnFocus}
        />
      )}
    </>
  );
}
